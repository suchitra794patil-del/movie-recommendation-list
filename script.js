let movies = [];

function addMovie() {
    let name = document.getElementById("movieName").value;
    let genre = document.getElementById("movieGenre").value;
    let rating = document.getElementById("movieRating").value;

    if (name === "" || genre === "" || rating === "") {
        alert("Please fill all fields!");
        return;
    }

    if (rating < 1 || rating > 10) {
        alert("Rating must be between 1 and 10!");
        return;
    }

    let movie = {
        name: name,
        genre: genre.toLowerCase(),
        rating: rating
    };

    movies.push(movie);

    displayMovies();

    document.getElementById("movieName").value = "";
    document.getElementById("movieGenre").value = "";
    document.getElementById("movieRating").value = "";
}

function displayMovies() {
    let movieList = document.getElementById("movieList");

    movieList.innerHTML = "";

    movies.forEach((movie, index) => {
        movieList.innerHTML += `
            <div class="movie-card">
                <h3>${movie.name}</h3>
                <p>Genre: ${movie.genre}</p>
                <p>Rating: ${movie.rating}/10 ⭐</p>
                <button onclick="deleteMovie(${index})">Delete</button>
            </div>
        `;
    });
}

function deleteMovie(index) {
    movies.splice(index, 1);
    displayMovies();
}

function recommendMovies() {
    let recommendationList = document.getElementById("recommendationList");

    recommendationList.innerHTML = "";

    if (movies.length === 0) {
        recommendationList.innerHTML = "<p>Add some movies first!</p>";
        return;
    }

    let genres = [...new Set(movies.map(movie => movie.genre))];

    let suggestions = {
        action: ["Avengers", "John Wick", "Mission Impossible"],
        romance: ["The Notebook", "La La Land", "Titanic"],
        comedy: ["Home Alone", "The Mask", "3 Idiots"],
        thriller: ["Shutter Island", "Gone Girl", "Knives Out"],
        animation: ["Finding Nemo", "Inside Out", "Toy Story"],
        drama: ["Forrest Gump", "The Pursuit of Happyness", "The Green Mile"],
        horror: ["A Quiet Place", "The Conjuring", "Insidious"]
    };

    genres.forEach(genre => {
        if (suggestions[genre]) {
            suggestions[genre].forEach(movieName => {
                recommendationList.innerHTML += `
                    <div class="recommendation-card">
                        <p>🎬 ${movieName} - Recommended for ${genre}</p>
                    </div>
                `;
            });
        } else {
            recommendationList.innerHTML += `
                <div class="recommendation-card">
                    <p>Explore more ${genre} movies!</p>
                </div>
            `;
        }
    });
}
