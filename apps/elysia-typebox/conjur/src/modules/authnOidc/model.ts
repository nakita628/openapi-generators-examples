import { t, type UnwrapSchema } from 'elysia'

export const AuthnOidcModel = {
  getAccessTokenViaOIDCParams: t.Object({
    service_id: t.String({ pattern: '^[^ :]+$' }),
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
  }),
  getAccessTokenViaOIDCHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  getAccessTokenViaOIDCBody: t.Object(
    { id_token: t.Optional(t.String()) },
    {
      example: { id_token: 'eyJhbGciOiJSUzI1NiIs......uTonCA' },
      description: 'OpenID Connect ID token',
    },
  ),
} as const

export type AuthnOidcModel = {
  [k in keyof typeof AuthnOidcModel]: UnwrapSchema<(typeof AuthnOidcModel)[k]>
}
