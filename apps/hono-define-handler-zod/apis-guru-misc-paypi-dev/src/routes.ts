import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BearerAuthSecurityScheme = { bearerFormat: 'Token', scheme: 'bearer', type: 'http' }

export const postCheckCodeHandler = defineHandler({
  json: z.object({
    code: z.string().default('123456').exactOptional(),
    email: z.string().default('test@test.com').exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }),
})

export const postSendCodeHandler = defineHandler({
  json: z.object({ email: z.string().exactOptional() }),
  response: z.object({
    message: z.boolean().exactOptional(),
    success: z.boolean().default(true).exactOptional(),
  }),
})
