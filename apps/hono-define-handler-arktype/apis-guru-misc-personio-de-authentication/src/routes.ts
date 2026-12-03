import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResponseSchema = type({ data: type({}), success: 'boolean' })

export type Response = typeof ResponseSchema.infer

export const AuthenticationTokenResponseSchema = type(ResponseSchema).and(
  type({ 'data?': type({ token: 'string' }) }),
)

export type AuthenticationTokenResponse = typeof AuthenticationTokenResponseSchema.infer

export const postAuthHandler = defineHandler({
  query: { '~standard': type({ client_id: 'string', client_secret: 'string' })['~standard'] },
  response: { '~standard': AuthenticationTokenResponseSchema['~standard'] },
})
