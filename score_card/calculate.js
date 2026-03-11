let home = 0
function Home1(){
    home+=1;
    document.getElementById("count").textContent = home;
}

function Home2(){
    home+=2;
    document.getElementById("count").textContent = home;
}

function Home3(){
    home+=3;
    document.getElementById("count").textContent = home;
}

let guest=0
function guest1(){
    guest+=1;
    document.getElementById("guestscore").textContent = guest;
}

function guest2(){
    guest+=2;
    document.getElementById("guestscore").textContent = guest;
}

function guest3(){
    guest+=3;
    document.getElementById("guestscore").textContent = guest;
}
function reset(){

    document.getElementById("count").textContent = 0;
    document.getElementById("guestscore").textContent = 0;
}