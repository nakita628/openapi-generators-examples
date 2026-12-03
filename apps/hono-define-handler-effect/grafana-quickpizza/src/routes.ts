import { defineHandler } from 'hono/factory'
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
})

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
})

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
})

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
})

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
})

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
})

export type Restrictions = Schema.Schema.Type<typeof RestrictionsSchema>

export const AuthTokenSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description: 'Authorization token header with format "Token {16 chars}"',
}

export const postApiPizzaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RestrictionsSchema),
  response: Schema.toStandardSchemaV1(PizzaRecommendationSchema),
})

export const getApiPizzaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PizzaSchema),
})

export const getApiIngredientsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.Literals(['olive_oil', 'tomato', 'mozzarella', 'topping']) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ingredients: Schema.optionalKey(Schema.Array(IngredientSchema)) }),
  ),
})

export const getApiDoughsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ doughs: Schema.optionalKey(Schema.Array(DoughSchema)) }),
  ),
})

export const getApiToolsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ tools: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})

export const getApiRatingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ratings: Schema.optionalKey(Schema.Array(RatingSchema)) }),
  ),
})

export const postApiRatingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RatingSchema),
  response: Schema.toStandardSchemaV1(RatingSchema),
})

export const deleteApiRatingsHandler = defineHandler({})

export const getApiRatingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RatingSchema),
})

export const putApiRatingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RatingSchema),
  response: Schema.toStandardSchemaV1(RatingSchema),
})

export const deleteApiRatingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchApiRatingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RatingSchema),
  response: Schema.toStandardSchemaV1(RatingSchema),
})

export const postApiUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
      password: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiUsersTokenLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      set_cookie: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      password: Schema.String,
      csrf: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
})

export const postApiUsersTokenLogoutHandler = defineHandler({})

export const postApiAdminLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, password: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
})

export const postApiCsrfTokenHandler = defineHandler({})

export const getApiQuotesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ quotes: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})

export const getApiNamesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ names: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})

export const getApiAdjectivesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ adjectives: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})

export const getApiConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const getApiStatusStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100), Schema.isLessThanOrEqualTo(599)),
    }),
  ),
})

export const getApiBytesNHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
})

export const getApiDelayDelayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ delay: Schema.String })),
})

export const getApiGetHandler = defineHandler({})

export const deleteApiDeleteHandler = defineHandler({})

export const postApiPostHandler = defineHandler({})

export const putApiPutHandler = defineHandler({})

export const patchApiPatchHandler = defineHandler({})

export const getApiCookiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ cookies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)) }),
  ),
})

export const postApiCookiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ cookieName: Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiHeadersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)) }),
  ),
})

export const getApiBasicAuthUsernamePasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, password: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
      authenticated: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const getApiXmlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.optionalKey(Schema.String) })),
})

export const getReadyHandler = defineHandler({})

export const getHealthzHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})
