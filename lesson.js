/*Chapter 6: Functions: Functions are a great building block that will reduce the amount of code 
you will need in your app. You can call a function whenever you need it, and you can write it as a
kind of template with variables. Depending on how you have written it, you can reuse it in many situations.
*/
/*Basic Functions:
Functions are a group of statements, variable declarations, loops, and so on
that are bundled together. */

/*How to invoke function and how to write function */

/*Invoking Functions: Functions can be recognized by the parantheses at the end. Below is 
the way on how to invoke functions: 
1. nameOfTheFunction();
2. functionThatTakesInput("the input", 5, true); */

/*writing functions: writing a function can be done using a function keyword. 
Syntax:
function nameOfTheFunction(){
//content of the function
} */
/*The above function can be called like this:
nameOfTheFunction(); Example: Let's write a function that asks for your name and then greets you:*/
function sayhello(){
    let you = "Onyeke Vitalis Izuchukwu";
    console.log("Hello", you + "!");
}
sayhello();

/*variable containing a function and variable inside a function */
let varContainingFunction = function(){
    let varInFunction = "I am in function.";
    console.log("Hi there!", varInFunction);
}
varContainingFunction();

/*Best way to name functions:
1. nameCase: first letter small case, new letter capital case E.g sayHello.
2. make sure that function name describes what the function is doing. E.g addNumbers.
3. use a verb to describe what the function is doing. E.g sayHi. */

/*function that add two numbers */
let addNumbers = function(){
    let a = 20;
    let b = 30;
    let c = a + b;
    console.log("Addition of a and b is: ", c);
}
addNumbers();

/*Parameters and Arguments: These are simply mean information passed into a function. E.g:
syntax:
function myFunc(param1, param2) {
// code of the function;
} */
function tester(para1, para2){
    return para1 + " " + para2;
}
const arg1 = "Argument 1";
const arg2 = "Argument 2";
console.log(tester(arg1, arg2));

/*A program that add two numbers */
function addTwoNumbers(x,y){
    return x + y;
}
console.log(addTwoNumbers(10, 29));/*x and y are parameters while 10 and 29 or 10 and 69 are arguments. */
console.log(addTwoNumbers(10, 69));

/*Default or unsuitable parameters
If you call a function with more arguments than parameters, nothing will
happen. */
function subTwoNumbers(x = 10, y = 20){
    return x - y;
}
console.log(subTwoNumbers());

/*Special functions and operators:
There are a few special ways of writing functions, as well as some special
operators that will come in handy. They are:
1. arrow functions.
2. The spread and rest operators */

/*Arrow functions: These are special way of writing functions. They look like this: For parameters;
(param1, param2) => body of the function;
For none parameter: () => body of the function;
For one parameter: Or for one parameter (no parentheses are needed here):
param => body of the function;
Or for a multiline function with two parameters:
(param1, param2) => {
// line 1;
// any number of lines;
}; */
function doingStuff(x){
    return x;
}
console.log(doingStuff("Great"));

/*while using arrow function, set a variable to store it. */
let doingArrowStuff = x => console.log(x);
doingArrowStuff("My great Arrow example");

let addThreeNumbers = (x, y, z) => console.log(x+y+z);
addThreeNumbers(10,30,40);

let sayhii = () => console.log("Hi my people");
sayhii();

/*Spread Operator */
let spread = ["so","much","fun"];
let message = ["Javascript","is", ...spread, "to","learn"];
console.log(message);

/*Rest Parameter: This is used inside parentheses as ... */
function restParam(param1, ...param2){
    console.log(param1,param2);
}
restParam("hi","there","how are you doing");

/*Returning function values: The return value makes function useful. The return value can be stored in a
variable. */
let addFourNumbers = function(x,y,z){
    return x+y+z;
}
console.log(addFourNumbers(10,20,40));

let arrowNum = (x,y) => console.log(x+y);
return arrowNum(10,20);

/*Variable scope in functions: Scope defines where you can access a certain
variable. When a variable is in scope, you can access it. */

/*Local Variable in functions: Local variables are only in scope within the function they are defined. */
function testAvailability(x) {/*x is a local variable used within the context of the function. */
return x;
}
testAvailability("Hi!");
console.log("Not available here:", x);/*x will not work here bc it is outside the local variable. 
local variables declared inside a function
are not available outside of the function, but with return you can make
their values available outside the function. var is a function scope while let is not.
if declared with var, you can use it anywhere but not with let.*/
function myDoing () {
    if (true) {
        var x = "local";
    }
    console.log(x);
}
myDoing ();

/*Global variable:
global variables are variables declared outside a function and not in some other code block.
so, a variable defined outside of a function is available within the
function as well as inside any functions or other code blocks inside that
function. */
let globeVar = "available anywhere";
console.log("outside function: ", globeVar);
function myGlob (){
    console.log("withing the function: ", globeVar);
}
myGlob();
console.log("still available outside function: ", globeVar);
