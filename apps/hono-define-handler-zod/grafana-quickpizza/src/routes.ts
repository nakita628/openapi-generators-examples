import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DoughSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Traditional'] })
    .exactOptional(),
  caloriesPerSlice: z
    .int()
    .meta({ examples: [200] })
    .exactOptional(),
})

export type Dough = z.infer<typeof DoughSchema>

export const IngredientSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Extra Virgin Olive Oil'] })
    .exactOptional(),
  caloriesPerSlice: z
    .int()
    .meta({ examples: [120] })
    .exactOptional(),
  vegetarian: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
})

export type Ingredient = z.infer<typeof IngredientSchema>

export const PizzaSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  name: z
    .string()
    .max(64)
    .meta({ examples: ['The Savory Margherita'] })
    .exactOptional(),
  dough: DoughSchema.exactOptional(),
  ingredients: z.array(IngredientSchema).exactOptional(),
  tool: z
    .string()
    .meta({ description: 'Tool used to make the pizza', examples: ['Wood Fired Oven'] })
    .exactOptional(),
})

export type Pizza = z.infer<typeof PizzaSchema>

export const PizzaRecommendationSchema = z.object({
  pizza: PizzaSchema.exactOptional(),
  calories: z
    .int()
    .meta({ description: 'Total calories per slice', examples: [505] })
    .exactOptional(),
  vegetarian: z
    .boolean()
    .meta({ description: 'Whether the pizza is vegetarian', examples: [true] })
    .exactOptional(),
})

export type PizzaRecommendation = z.infer<typeof PizzaRecommendationSchema>

export const RatingSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1], readOnly: true })
    .exactOptional(),
  stars: z
    .int()
    .min(1)
    .max(5)
    .meta({ description: 'Rating score (1-5)', examples: [5] }),
  pizza_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'ID of the pizza being rated', examples: [1] }),
})

export type Rating = z.infer<typeof RatingSchema>

export const RestrictionsSchema = z.object({
  maxCaloriesPerSlice: z
    .int()
    .default(1000)
    .meta({ description: 'Maximum calories per slice', examples: [800] })
    .exactOptional(),
  mustBeVegetarian: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the pizza must be vegetarian', examples: [true] })
    .exactOptional(),
  excludedIngredients: z
    .array(z.string())
    .meta({ description: 'Ingredients to exclude', examples: [['anchovies', 'bacon']] })
    .exactOptional(),
  excludedTools: z
    .array(z.string())
    .meta({ description: 'Tools to exclude', examples: [[]] })
    .exactOptional(),
  maxNumberOfToppings: z
    .int()
    .default(5)
    .meta({ description: 'Maximum number of toppings', examples: [4] })
    .exactOptional(),
  minNumberOfToppings: z
    .int()
    .default(3)
    .meta({ description: 'Minimum number of toppings', examples: [2] })
    .exactOptional(),
  customName: z
    .string()
    .max(64)
    .meta({ description: 'Custom name for the pizza', examples: ['My Special Pizza'] })
    .exactOptional(),
})

export type Restrictions = z.infer<typeof RestrictionsSchema>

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
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: PizzaSchema,
})

export const getApiIngredientsTypeHandler = defineHandler({
  param: z.object({ type: z.enum(['olive_oil', 'tomato', 'mozzarella', 'topping']) }),
  response: z.object({ ingredients: z.array(IngredientSchema).exactOptional() }),
})

export const getApiDoughsHandler = defineHandler({
  response: z.object({ doughs: z.array(DoughSchema).exactOptional() }),
})

export const getApiToolsHandler = defineHandler({
  response: z.object({ tools: z.array(z.string()).exactOptional() }),
})

export const getApiRatingsHandler = defineHandler({
  response: z.object({ ratings: z.array(RatingSchema).exactOptional() }),
})

export const postApiRatingsHandler = defineHandler({ json: RatingSchema, response: RatingSchema })

export const deleteApiRatingsHandler = defineHandler({})

export const getApiRatingsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: RatingSchema,
})

export const putApiRatingsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: RatingSchema,
  response: RatingSchema,
})

export const deleteApiRatingsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const patchApiRatingsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: RatingSchema,
  response: RatingSchema,
})

export const postApiUsersHandler = defineHandler({
  json: z.object({ username: z.string().max(32), password: z.string() }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    username: z.string().exactOptional(),
  }),
})

export const postApiUsersTokenLoginHandler = defineHandler({
  query: z.object({ set_cookie: z.stringbool().exactOptional() }),
  json: z.object({ username: z.string(), password: z.string(), csrf: z.string().exactOptional() }),
  response: z.object({ token: z.string().exactOptional() }),
})

export const postApiUsersTokenLogoutHandler = defineHandler({})

export const postApiAdminLoginHandler = defineHandler({
  query: z.object({ user: z.string(), password: z.string() }),
  response: z.object({ token: z.string().exactOptional() }),
})

export const postApiCsrfTokenHandler = defineHandler({})

export const getApiQuotesHandler = defineHandler({
  response: z.object({ quotes: z.array(z.string()).exactOptional() }),
})

export const getApiNamesHandler = defineHandler({
  response: z.object({ names: z.array(z.string()).exactOptional() }),
})

export const getApiAdjectivesHandler = defineHandler({
  response: z.object({ adjectives: z.array(z.string()).exactOptional() }),
})

export const getApiConfigHandler = defineHandler({ response: z.record(z.string(), z.string()) })

export const getApiStatusStatusHandler = defineHandler({
  param: z.object({
    status: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(100).max(599),
    ),
  }),
})

export const getApiBytesNHandler = defineHandler({
  param: z.object({
    n: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
})

export const getApiDelayDelayHandler = defineHandler({ param: z.object({ delay: z.string() }) })

export const getApiGetHandler = defineHandler({})

export const deleteApiDeleteHandler = defineHandler({})

export const postApiPostHandler = defineHandler({})

export const putApiPutHandler = defineHandler({})

export const patchApiPatchHandler = defineHandler({})

export const getApiCookiesHandler = defineHandler({
  response: z.object({ cookies: z.record(z.string(), z.string()).exactOptional() }),
})

export const postApiCookiesHandler = defineHandler({
  query: z.object({ cookieName: z.string().exactOptional() }),
})

export const getApiHeadersHandler = defineHandler({
  response: z.object({ headers: z.record(z.string(), z.string()).exactOptional() }),
})

export const getApiBasicAuthUsernamePasswordHandler = defineHandler({
  param: z.object({ username: z.string(), password: z.string() }),
  response: z.object({
    user: z.string().exactOptional(),
    password: z.string().exactOptional(),
    authenticated: z.boolean().exactOptional(),
  }),
})

export const getApiJsonHandler = defineHandler({
  query: z.object({ param: z.string().exactOptional() }),
  response: z.record(z.string(), z.string()),
})

export const getApiXmlHandler = defineHandler({
  query: z.object({ param: z.string().exactOptional() }),
})

export const getReadyHandler = defineHandler({})

export const getHealthzHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})
