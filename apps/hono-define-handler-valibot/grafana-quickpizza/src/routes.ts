import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DoughSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Traditional'] })),
    caloriesPerSlice: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
  }),
)

export type Dough = v.InferOutput<typeof DoughSchema>

export const IngredientSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Extra Virgin Olive Oil'] })),
    caloriesPerSlice: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [120] })),
    vegetarian: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
)

export type Ingredient = v.InferOutput<typeof IngredientSchema>

export const PizzaSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.metadata({ examples: ['The Savory Margherita'] }),
    ),
    dough: DoughSchema,
    ingredients: v.array(IngredientSchema),
    tool: v.pipe(
      v.string(),
      v.description('Tool used to make the pizza'),
      v.metadata({ examples: ['Wood Fired Oven'] }),
    ),
  }),
)

export type Pizza = v.InferOutput<typeof PizzaSchema>

export const PizzaRecommendationSchema = v.partial(
  v.object({
    pizza: PizzaSchema,
    calories: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total calories per slice'),
      v.metadata({ examples: [505] }),
    ),
    vegetarian: v.pipe(
      v.boolean(),
      v.description('Whether the pizza is vegetarian'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type PizzaRecommendation = v.InferOutput<typeof PizzaRecommendationSchema>

export const RatingSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1], readOnly: true }),
    ),
  ),
  stars: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
    v.description('Rating score (1-5)'),
    v.metadata({ examples: [5] }),
  ),
  pizza_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('ID of the pizza being rated'),
    v.metadata({ examples: [1] }),
  ),
})

export type Rating = v.InferOutput<typeof RatingSchema>

export const RestrictionsSchema = v.object({
  maxCaloriesPerSlice: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1000),
    v.description('Maximum calories per slice'),
    v.metadata({ examples: [800] }),
  ),
  mustBeVegetarian: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the pizza must be vegetarian'),
    v.metadata({ examples: [true] }),
  ),
  excludedIngredients: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Ingredients to exclude'),
      v.metadata({ examples: [['anchovies', 'bacon']] }),
    ),
  ),
  excludedTools: v.optional(
    v.pipe(v.array(v.string()), v.description('Tools to exclude'), v.metadata({ examples: [[]] })),
  ),
  maxNumberOfToppings: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 5),
    v.description('Maximum number of toppings'),
    v.metadata({ examples: [4] }),
  ),
  minNumberOfToppings: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 3),
    v.description('Minimum number of toppings'),
    v.metadata({ examples: [2] }),
  ),
  customName: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description('Custom name for the pizza'),
      v.metadata({ examples: ['My Special Pizza'] }),
    ),
  ),
})

export type Restrictions = v.InferOutput<typeof RestrictionsSchema>

export const AuthTokenSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description: 'Authorization token header with format "Token {16 chars}"',
}

export const postApiPizzaHandler = defineHandler({
  json: RestrictionsSchema,
  response: PizzaRecommendationSchema,
})

export const getApiPizzaIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: PizzaSchema,
})

export const getApiIngredientsTypeHandler = defineHandler({
  param: v.object({ type: v.picklist(['olive_oil', 'tomato', 'mozzarella', 'topping']) }),
  response: v.partial(v.object({ ingredients: v.array(IngredientSchema) })),
})

export const getApiDoughsHandler = defineHandler({
  response: v.partial(v.object({ doughs: v.array(DoughSchema) })),
})

export const getApiToolsHandler = defineHandler({
  response: v.partial(v.object({ tools: v.array(v.string()) })),
})

export const getApiRatingsHandler = defineHandler({
  response: v.partial(v.object({ ratings: v.array(RatingSchema) })),
})

export const postApiRatingsHandler = defineHandler({ json: RatingSchema, response: RatingSchema })

export const deleteApiRatingsHandler = defineHandler({})

export const getApiRatingsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: RatingSchema,
})

export const putApiRatingsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: RatingSchema,
  response: RatingSchema,
})

export const deleteApiRatingsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchApiRatingsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: RatingSchema,
  response: RatingSchema,
})

export const postApiUsersHandler = defineHandler({
  json: v.object({ username: v.pipe(v.string(), v.maxCodePoints(32)), password: v.string() }),
  response: v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      username: v.string(),
    }),
  ),
})

export const postApiUsersTokenLoginHandler = defineHandler({
  query: v.partial(
    v.object({
      set_cookie: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.object({ username: v.string(), password: v.string(), csrf: v.optional(v.string()) }),
  response: v.partial(v.object({ token: v.string() })),
})

export const postApiUsersTokenLogoutHandler = defineHandler({})

export const postApiAdminLoginHandler = defineHandler({
  query: v.object({ user: v.string(), password: v.string() }),
  response: v.partial(v.object({ token: v.string() })),
})

export const postApiCsrfTokenHandler = defineHandler({})

export const getApiQuotesHandler = defineHandler({
  response: v.partial(v.object({ quotes: v.array(v.string()) })),
})

export const getApiNamesHandler = defineHandler({
  response: v.partial(v.object({ names: v.array(v.string()) })),
})

export const getApiAdjectivesHandler = defineHandler({
  response: v.partial(v.object({ adjectives: v.array(v.string()) })),
})

export const getApiConfigHandler = defineHandler({ response: v.record(v.string(), v.string()) })

export const getApiStatusStatusHandler = defineHandler({
  param: v.object({
    status: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 100, maximum: 599 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(100),
      v.maxValue(599),
    ),
  }),
})

export const getApiBytesNHandler = defineHandler({
  param: v.object({
    n: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  }),
})

export const getApiDelayDelayHandler = defineHandler({ param: v.object({ delay: v.string() }) })

export const getApiGetHandler = defineHandler({})

export const deleteApiDeleteHandler = defineHandler({})

export const postApiPostHandler = defineHandler({})

export const putApiPutHandler = defineHandler({})

export const patchApiPatchHandler = defineHandler({})

export const getApiCookiesHandler = defineHandler({
  response: v.partial(v.object({ cookies: v.record(v.string(), v.string()) })),
})

export const postApiCookiesHandler = defineHandler({
  query: v.partial(v.object({ cookieName: v.string() })),
})

export const getApiHeadersHandler = defineHandler({
  response: v.partial(v.object({ headers: v.record(v.string(), v.string()) })),
})

export const getApiBasicAuthUsernamePasswordHandler = defineHandler({
  param: v.object({ username: v.string(), password: v.string() }),
  response: v.partial(
    v.object({ user: v.string(), password: v.string(), authenticated: v.boolean() }),
  ),
})

export const getApiJsonHandler = defineHandler({
  query: v.partial(v.object({ param: v.string() })),
  response: v.record(v.string(), v.string()),
})

export const getApiXmlHandler = defineHandler({ query: v.partial(v.object({ param: v.string() })) })

export const getReadyHandler = defineHandler({})

export const getHealthzHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})
