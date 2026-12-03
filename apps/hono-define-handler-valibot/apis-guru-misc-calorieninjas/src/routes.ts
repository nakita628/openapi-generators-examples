import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const XApiKeySecurityScheme = { in: 'header', name: 'api_key', type: 'apiKey' }

export const getV1NutritionHandler = defineHandler({
  query: v.object({ query: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1500)) }),
})
