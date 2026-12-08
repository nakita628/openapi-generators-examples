import { t, type UnwrapSchema } from 'elysia'

export const AuthnJwtModel = {
  getAccessTokenViaJWTParams: t.Object({
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
    service_id: t.String({ pattern: '^[^ :]+$' }),
  }),
  getAccessTokenViaJWTHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  getAccessTokenViaJWTBody: t.Object(
    { jwt: t.Optional(t.String()) },
    { example: { jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' } },
  ),
  getAccessTokenViaJWTWithIdParams: t.Object({
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
    id: t.String({
      minLength: 1,
      example: 'SomeUserID',
      description: 'Represents the user/host identity',
    }),
    service_id: t.String({ pattern: '^[^ :]+$' }),
  }),
  getAccessTokenViaJWTWithIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  getAccessTokenViaJWTWithIdBody: t.Unknown(),
} as const

export type AuthnJwtModel = {
  [k in keyof typeof AuthnJwtModel]: UnwrapSchema<(typeof AuthnJwtModel)[k]>
}
