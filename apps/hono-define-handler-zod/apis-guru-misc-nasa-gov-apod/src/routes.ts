import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const getApodHandler = defineHandler({
  query: z.object({ date: z.string().exactOptional(), hd: z.stringbool().exactOptional() }),
  response: z.array(z.any()),
})
