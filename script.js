const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

let index = 0;

const capital = document.getElementById("capital");
const small = document.getElementById("small");

function showLetter(){

capital.textContent = alphabet[index];

small.textContent = alphabet[index].toLowerCase();

capital.classList.remove("bounce");
small.classList.remove("bounce");

void capital.offsetWidth;

capital.classList.add("bounce");
small.classList.add("bounce");

}

function nextLetter(){

index++;

if(index>=alphabet.length){

index=0;

}

showLetter();

}

function previousLetter(){

index--;

if(index<0){

index=alphabet.length-1;

}

showLetter();

}

showLetter();