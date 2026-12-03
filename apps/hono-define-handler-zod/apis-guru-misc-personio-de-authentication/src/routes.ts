import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResponseSchema = z.object({ data: z.object({}), success: z.boolean() })

export type Response = z.infer<typeof ResponseSchema>

export const AuthenticationTokenResponseSchema = z.intersection(
  ResponseSchema,
  z.object({ data: z.object({ token: z.string() }).exactOptional() }),
)

export type AuthenticationTokenResponse = z.infer<typeof AuthenticationTokenResponseSchema>

export const postAuthHandler = defineHandler({
  query: z.object({ client_id: z.string(), client_secret: z.string() }),
  response: AuthenticationTokenResponseSchema,
})
