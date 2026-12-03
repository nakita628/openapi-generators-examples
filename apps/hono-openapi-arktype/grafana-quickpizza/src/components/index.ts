import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DoughSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'caloriesPerSlice?': 'number.integer',
}).configure({ ref: 'Dough' })

export type Dough = typeof DoughSchema.infer

export const IngredientSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'caloriesPerSlice?': 'number.integer',
  'vegetarian?': 'boolean',
}).configure({ ref: 'Ingredient' })

export type Ingredient = typeof IngredientSchema.infer

export const PizzaSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'dough?': DoughSchema,
  'ingredients?': type(IngredientSchema).array(),
  'tool?': type('string').describe('Tool used to make the pizza'),
}).configure({ ref: 'Pizza' })

export type Pizza = typeof PizzaSchema.infer

export const PizzaRecommendationSchema = type({
  'pizza?': PizzaSchema,
  'calories?': type('number.integer').describe('Total calories per slice'),
  'vegetarian?': type('boolean').describe('Whether the pizza is vegetarian'),
}).configure({ ref: 'PizzaRecommendation' })

export type PizzaRecommendation = typeof PizzaRecommendationSchema.infer

export const RatingSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  stars: type('number.integer >= 1 & number.integer <= 5').describe('Rating score (1-5)'),
  pizza_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the pizza being rated'),
}).configure({ ref: 'Rating' })

export type Rating = typeof RatingSchema.infer

export const RestrictionsSchema = type({
  'maxCaloriesPerSlice?': type('number.integer').describe('Maximum calories per slice'),
  'mustBeVegetarian?': type('boolean').describe('Whether the pizza must be vegetarian'),
  'excludedIngredients?': type('string[]').describe('Ingredients to exclude'),
  'excludedTools?': type('string[]').describe('Tools to exclude'),
  'maxNumberOfToppings?': type('number.integer').describe('Maximum number of toppings'),
  'minNumberOfToppings?': type('number.integer').describe('Minimum number of toppings'),
  'customName?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Custom name for the pizza'),
}).configure({ ref: 'Restrictions' })

export type Restrictions = typeof RestrictionsSchema.infer

export const AuthTokenSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description: 'Authorization token header with format "Token {16 chars}"',
}
