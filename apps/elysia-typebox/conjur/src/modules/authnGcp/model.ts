import { t, type UnwrapSchema } from 'elysia'

export const AuthnGcpModel = {
  getAccessTokenViaGCPParams: t.Object({ account: t.String() }),
  getAccessTokenViaGCPHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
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
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  getGCPAuthenticatorStatusResponse200: t.Object({
    status: t.String({
      example: 'error',
      description: "The status of the endpoint, 'error' if there was an error",
    }),
    error: t.Optional(
      t.String({
        example:
          "#<Errors::Authentication::AuthenticatorNotFound: CONJ00001E Authenticator 'authn-oidc' is not implemented in Conjur>",
        description: 'The error message if there was an error',
      }),
    ),
  }),
  getGCPAuthenticatorStatusResponse500: t.Unknown(),
} as const

export type AuthnGcpModel = {
  [k in keyof typeof AuthnGcpModel]: UnwrapSchema<(typeof AuthnGcpModel)[k]>
}
