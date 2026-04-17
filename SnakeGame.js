let game = document.getElementById("game");
let ctx = game.getContext("2d");

game.width = 500;
game.height = 500;

let velocityX = 50;
let velocityY = 0;

let snake = {
    tails: [
        {x: 0, y: 0},
        {x: -50, y: 0},
        {x: -100, y: 0}
    ],
    snakeWidth: 50,
    snakeHeight: 50,
};

const cols = Math.floor(game.width / 50);
const rows = Math.floor(game.height / 50); 
const posX = Math.floor(Math.random() * cols) * 50;
const posY = Math.floor(Math.random() * rows) * 50;

let apple = {
    x: posX,
    y: posY,
    appleWidth: 50,
    appleHeight: 50
};

window.addEventListener("keydown", (e) => {
            switch(e.key){
                case 'ArrowUp':
                velocityX = 0;
                velocityY = -50;
                break;

                case 'ArrowDown':
                velocityX = 0;
                velocityY = 50;
                break;

                case 'ArrowLeft':
                    velocityY = 0;
                    velocityX = -50;
                break;

                case 'ArrowRight':
                    velocityY = 0;
                    velocityX = 50;
                break;
            }
        });

function animate(){

    ctx.clearRect(0, 0, game.width, game.height);

    for(let x = snake.tails.length - 1; x > 0; x--){
            snake.tails[x].x = snake.tails[x - 1].x;
            snake.tails[x].y = snake.tails[x - 1].y;
    }

    snake.tails[0].x += velocityX;
    snake.tails[0].y += velocityY;
    
    for(let i = 0; i < snake.tails.length; i++){

        if(snake.tails[i].x + snake.snakeWidth > game.width + 50){
            snake.tails[i].x = -50;
        }else if(snake.tails[i].x + snake.snakeWidth == -50){
            snake.tails[i].x = game.width;
        }else if(snake.tails[i].y + snake.snakeHeight > game.height + 50){
            snake.tails[i].y = -50;
        }else if(snake.tails[i].y + snake.snakeHeight == -50){
            snake.tails[i].y = game.height;
        }

        let collision = detCol(snake, apple);
        if(collision){
            apple.x = Math.floor(Math.random() * cols) * 50;
            apple.y = Math.floor(Math.random() * rows) * 50;

            let last = snake.tails[snake.tails.length - 1];
            snake.tails.push({ x: last.x, y: last.y });

            if(snake.tails[i].x < apple.x + apple.appleWidth && snake.tails[i].x + snake.snakeWidth > apple.x &&
           snake.tails[i].y < apple.y + apple.appleHeight && snake.tails[i].y + snake.snakeHeight > apple.y){
                apple.x = Math.floor(Math.random() * cols) * 50;
                apple.y = Math.floor(Math.random() * rows) * 50;
            }
        }

        ctx.fillStyle = "green";
        ctx.fillRect(snake.tails[i].x, snake.tails[i].y, snake.snakeWidth, snake.snakeHeight);
    }

    ctx.fillStyle = "red";
    ctx.fillRect(apple.x, apple.y, apple.appleWidth, apple.appleHeight);
}

setInterval(animate, 250);

function detCol(a, b){
    return a.tails[0].x < b.x + b.appleWidth &&  a.tails[0].x + a.snakeWidth > b.x &&
           a.tails[0].y < b.y + b.appleHeight && a.tails[0].y + a.snakeHeight > b.y;
}

