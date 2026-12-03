import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const XApiKeySecurityScheme = { in: 'header', name: 'api_key', type: 'apiKey' }

export const getV1NutritionHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
    })['~standard'],
  },
})
