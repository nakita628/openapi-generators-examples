import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
})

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
})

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
})

export type Pizza = typeof PizzaSchema.infer

export const PizzaRecommendationSchema = type({
  'pizza?': PizzaSchema,
  'calories?': type('number.integer').describe('Total calories per slice'),
  'vegetarian?': type('boolean').describe('Whether the pizza is vegetarian'),
})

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
})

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
})

export type Restrictions = typeof RestrictionsSchema.infer

export const AuthTokenSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description: 'Authorization token header with format "Token {16 chars}"',
}

export const postApiPizzaHandler = defineHandler({
  json: { '~standard': RestrictionsSchema['~standard'] },
  response: { '~standard': PizzaRecommendationSchema['~standard'] },
})

export const getApiPizzaIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PizzaSchema['~standard'] },
})

export const getApiIngredientsTypeHandler = defineHandler({
  param: {
    '~standard': type({ type: "'olive_oil' | 'tomato' | 'mozzarella' | 'topping'" })['~standard'],
  },
  response: { '~standard': type({ 'ingredients?': type(IngredientSchema).array() })['~standard'] },
})

export const getApiDoughsHandler = defineHandler({
  response: { '~standard': type({ 'doughs?': type(DoughSchema).array() })['~standard'] },
})

export const getApiToolsHandler = defineHandler({
  response: { '~standard': type({ 'tools?': 'string[]' })['~standard'] },
})

export const getApiRatingsHandler = defineHandler({
  response: { '~standard': type({ 'ratings?': type(RatingSchema).array() })['~standard'] },
})

export const postApiRatingsHandler = defineHandler({
  json: { '~standard': RatingSchema['~standard'] },
  response: { '~standard': RatingSchema['~standard'] },
})

export const deleteApiRatingsHandler = defineHandler({})

export const getApiRatingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': RatingSchema['~standard'] },
})

export const putApiRatingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': RatingSchema['~standard'] },
  response: { '~standard': RatingSchema['~standard'] },
})

export const deleteApiRatingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const patchApiRatingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': RatingSchema['~standard'] },
  response: { '~standard': RatingSchema['~standard'] },
})

export const postApiUsersHandler = defineHandler({
  json: {
    '~standard': type({
      username: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
      password: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'username?': 'string',
    })['~standard'],
  },
})

export const postApiUsersTokenLoginHandler = defineHandler({
  query: {
    '~standard': type({
      'set_cookie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ username: 'string', password: 'string', 'csrf?': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postApiUsersTokenLogoutHandler = defineHandler({})

export const postApiAdminLoginHandler = defineHandler({
  query: { '~standard': type({ user: 'string', password: 'string' })['~standard'] },
  response: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postApiCsrfTokenHandler = defineHandler({})

export const getApiQuotesHandler = defineHandler({
  response: { '~standard': type({ 'quotes?': 'string[]' })['~standard'] },
})

export const getApiNamesHandler = defineHandler({
  response: { '~standard': type({ 'names?': 'string[]' })['~standard'] },
})

export const getApiAdjectivesHandler = defineHandler({
  response: { '~standard': type({ 'adjectives?': 'string[]' })['~standard'] },
})

export const getApiConfigHandler = defineHandler({
  response: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const getApiStatusStatusHandler = defineHandler({
  param: {
    '~standard': type({
      status: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 100 & number.integer <= 599'),
    })['~standard'],
  },
})

export const getApiBytesNHandler = defineHandler({
  param: {
    '~standard': type({
      n: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
})

export const getApiDelayDelayHandler = defineHandler({
  param: { '~standard': type({ delay: 'string' })['~standard'] },
})

export const getApiGetHandler = defineHandler({})

export const deleteApiDeleteHandler = defineHandler({})

export const postApiPostHandler = defineHandler({})

export const putApiPutHandler = defineHandler({})

export const patchApiPatchHandler = defineHandler({})

export const getApiCookiesHandler = defineHandler({
  response: { '~standard': type({ 'cookies?': type({ '[string]': 'string' }) })['~standard'] },
})

export const postApiCookiesHandler = defineHandler({
  query: { '~standard': type({ 'cookieName?': 'string' })['~standard'] },
})

export const getApiHeadersHandler = defineHandler({
  response: { '~standard': type({ 'headers?': type({ '[string]': 'string' }) })['~standard'] },
})

export const getApiBasicAuthUsernamePasswordHandler = defineHandler({
  param: { '~standard': type({ username: 'string', password: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'user?': 'string', 'password?': 'string', 'authenticated?': 'boolean' })[
      '~standard'
    ],
  },
})

export const getApiJsonHandler = defineHandler({
  query: { '~standard': type({ 'param?': 'string' })['~standard'] },
  response: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const getApiXmlHandler = defineHandler({
  query: { '~standard': type({ 'param?': 'string' })['~standard'] },
})

export const getReadyHandler = defineHandler({})

export const getHealthzHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})
