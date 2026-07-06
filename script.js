const API_KEY = "7b47696e31c102864b1f0ea9d4d447dc";

const searchBtn=document.getElementById("searchBtn");
const searchInput=document.getElementById("searchInput");
const movies=document.getElementById("movies");

searchBtn.addEventListener("click",searchMovie);

async function searchMovie(){

const movieName=searchInput.value;

const url=`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${movieName}`;

const response=await fetch(url);

const data=await response.json();

displayMovies(data.results);

}

function displayMovies(list){

movies.innerHTML="";

list.forEach(movie=>{

const poster=movie.poster_path
?`https://image.tmdb.org/t/p/w500${movie.poster_path}`
:"https://via.placeholder.com/500x750?text=No+Image";

movies.innerHTML+=`

<div class="movie">

<img src="${poster}">

<h3>${movie.title}</h3>

<p>⭐ ${movie.vote_average}</p>

<p>${movie.release_date}</p>

</div>

`;

});

}