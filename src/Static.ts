/*
1. Добавьте публичное поле `counter` с начальным значением `0`
2. Добавьте публичное статическое поле `counterStatic` с начальным значением `0`
3. Добавьте публичный статический метод `PI`, возвращающий значение `Math.PI`
4. Добавьте публичный статический метод `ceil`, возвращающий число округленное в большую сторону
*/
export default class TestClass {
    // 1. Обычное поле
    public counter: number = 0;

    // 2. Статическое поле
    public static counterStatic: number = 0;

    // 3. Статический метод для получения PI
    public static PI(): number {
        return Math.PI;
    }

    // 4. Статический метод для округления вверх
    public static ceil(value: number): number {
        return Math.ceil(value);
    }
}
