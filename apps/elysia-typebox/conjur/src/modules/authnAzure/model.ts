import { t, type UnwrapSchema } from 'elysia'

export const AuthnAzureModel = {
  getAccessTokenViaAzureParams: t.Object({
    service_id: t.String({ pattern: '^[^ :]+$' }),
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
    login: t.Unknown(),
  }),
  getAccessTokenViaAzureHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
    'accept-encoding': t.Optional(
      t.UnionEnum(['application/json', 'base64'], { default: 'application/json' }),
    ),
  }),
  getAccessTokenViaAzureBody: t.Object(
    { jwt: t.Optional(t.String()) },
    {
      example: { jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' },
      description: 'Azure instance identity token',
    },
  ),
} as const

export type AuthnAzureModel = {
  [k in keyof typeof AuthnAzureModel]: UnwrapSchema<(typeof AuthnAzureModel)[k]>
}
