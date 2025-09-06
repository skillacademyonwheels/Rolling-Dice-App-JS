var dice;
var dices = ['&#9856;', '&#9857;', '&#9858;', '&#9859;', '&#9860;', '&#9861;'];
var stopped = true;
var t;

// Function to start rolling the dice
function changeDice() {
   var random = Math.floor(Math.random() * 6);
   document.getElementById("dice").innerHTML = dices[random];
    }

function stopstart() {
    if (stopped) {
        stopped = false;
        t = setInterval(changeDice, 1000);
    } else {
        clearInterval(t);
        stopped = true;
    }
}

window.onload = function() {
    dice = document.getElementById("dice");
    stopstart();
}