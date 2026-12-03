import { Effect, Schema, SchemaTransformation } from 'effect'

export const DoughSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Traditional'] })),
  caloriesPerSlice: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
  ),
}).annotate({ identifier: 'Dough' })

export type Dough = Schema.Schema.Type<typeof DoughSchema>

export const IngredientSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Extra Virgin Olive Oil'] }),
  ),
  caloriesPerSlice: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [120] }),
  ),
  vegetarian: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
}).annotate({ identifier: 'Ingredient' })

export type Ingredient = Schema.Schema.Type<typeof IngredientSchema>

export const PizzaSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['The Savory Margherita'] }),
  ),
  dough: Schema.optionalKey(DoughSchema),
  ingredients: Schema.optionalKey(Schema.Array(IngredientSchema)),
  tool: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Tool used to make the pizza',
      jsonSchemaExamples: ['Wood Fired Oven'],
    }),
  ),
}).annotate({ identifier: 'Pizza' })

export type Pizza = Schema.Schema.Type<typeof PizzaSchema>

export const PizzaRecommendationSchema = Schema.Struct({
  pizza: Schema.optionalKey(PizzaSchema),
  calories: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total calories per slice',
      jsonSchemaExamples: [505],
    }),
  ),
  vegetarian: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the pizza is vegetarian',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ identifier: 'PizzaRecommendation' })

export type PizzaRecommendation = Schema.Schema.Type<typeof PizzaRecommendationSchema>

export const RatingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1], readOnly: true }),
  ),
  stars: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5),
  ).annotate({ description: 'Rating score (1-5)', jsonSchemaExamples: [5] }),
  pizza_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'ID of the pizza being rated', jsonSchemaExamples: [1] }),
}).annotate({ identifier: 'Rating' })

export type Rating = Schema.Schema.Type<typeof RatingSchema>

export const RestrictionsSchema = Schema.Struct({
  maxCaloriesPerSlice: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1000)))
    .annotate({ description: 'Maximum calories per slice', jsonSchemaExamples: [800] }),
  mustBeVegetarian: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'Whether the pizza must be vegetarian', jsonSchemaExamples: [true] },
  ),
  excludedIngredients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Ingredients to exclude',
      jsonSchemaExamples: [['anchovies', 'bacon']],
    }),
  ),
  excludedTools: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tools to exclude',
      jsonSchemaExamples: [[]],
    }),
  ),
  maxNumberOfToppings: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({ description: 'Maximum number of toppings', jsonSchemaExamples: [4] }),
  minNumberOfToppings: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(3)))
    .annotate({ description: 'Minimum number of toppings', jsonSchemaExamples: [2] }),
  customName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'Custom name for the pizza',
      jsonSchemaExamples: ['My Special Pizza'],
    }),
  ),
}).annotate({ identifier: 'Restrictions' })

export type Restrictions = Schema.Schema.Type<typeof RestrictionsSchema>

export const AuthTokenSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description: 'Authorization token header with format "Token {16 chars}"',
}
