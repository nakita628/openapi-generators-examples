import { Type, type Static } from 'typebox'

export const ResponseSchema = Type.Object(
  { data: Type.Object({}), success: Type.Boolean() },
  { ref: 'Response' },
)

export type Response = Static<typeof ResponseSchema>

export const AuthenticationTokenResponseSchema = Type.Intersect(
  [ResponseSchema, Type.Object({ data: Type.Optional(Type.Object({ token: Type.String() })) })],
  { ref: 'AuthenticationTokenResponse' },
)

export type AuthenticationTokenResponse = Static<typeof AuthenticationTokenResponseSchema>
