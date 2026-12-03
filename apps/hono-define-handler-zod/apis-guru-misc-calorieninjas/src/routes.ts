import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const XApiKeySecurityScheme = { in: 'header', name: 'api_key', type: 'apiKey' }

export const getV1NutritionHandler = defineHandler({
  query: z.object({ query: z.string().min(0).max(1500) }),
})
