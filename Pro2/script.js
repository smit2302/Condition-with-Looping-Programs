let secret = 7;
let guess;

while (guess != secret) {
  guess = prompt("Guess a number between 1 and 10:");

  if (guess == secret) {
    alert("Correct! You guessed the number.");
  } else if (guess > secret) {
    alert("Too high! Try again.");
  } else {
    alert("Too low! Try again.");
  }
}