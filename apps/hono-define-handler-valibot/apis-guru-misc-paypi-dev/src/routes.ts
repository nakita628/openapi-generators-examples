import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BearerAuthSecurityScheme = { bearerFormat: 'Token', scheme: 'bearer', type: 'http' }

export const postCheckCodeHandler = defineHandler({
  json: v.object({
    code: v.optional(v.string(), '123456'),
    email: v.optional(v.string(), 'test@test.com'),
  }),
  response: v.partial(v.object({ message: v.string(), success: v.boolean() })),
})

export const postSendCodeHandler = defineHandler({
  json: v.partial(v.object({ email: v.string() })),
  response: v.object({ message: v.optional(v.boolean()), success: v.optional(v.boolean(), true) }),
})
