import { t } from 'elysia'

export const ResponseSchema = t.Object(
  { data: t.Object({}), success: t.Boolean() },
  { title: 'Default response object' },
)

export const AuthenticationTokenResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ data: t.Optional(t.Object({ token: t.String() })) })],
  { title: 'Request Authentication Token response' },
)
