import { type } from 'arktype'

export const ResponseSchema = type({ data: type({}), success: 'boolean' })

export type Response = typeof ResponseSchema.infer

export const AuthenticationTokenResponseSchema = type(ResponseSchema).and(
  type({ 'data?': type({ token: 'string' }) }),
)

export type AuthenticationTokenResponse = typeof AuthenticationTokenResponseSchema.infer
