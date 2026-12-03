import { t, type UnwrapSchema } from 'elysia'

export const AuthnGcpModel = {
  getAccessTokenViaGCPParams: t.Object({ account: t.String() }),
  getAccessTokenViaGCPHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
    'accept-encoding': t.Optional(t.Literal('base64')),
  }),
  getAccessTokenViaGCPBody: t.Object(
    { jwt: t.Optional(t.String()) },
    {
      example: { jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' },
      description: 'Google Cloud instance identity token',
    },
  ),
  getGCPAuthenticatorStatusParams: t.Object({ account: t.String() }),
  getGCPAuthenticatorStatusHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
  }),
} as const

export type AuthnGcpModel = {
  [k in keyof typeof AuthnGcpModel]: UnwrapSchema<(typeof AuthnGcpModel)[k]>
}
