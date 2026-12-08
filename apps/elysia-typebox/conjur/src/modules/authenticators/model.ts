import { t, type UnwrapSchema } from 'elysia'

export const AuthenticatorsModel = {
  getAuthenticatorsHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  getAuthenticatorsResponse200: t.Object({
    installed: t.Optional(
      t.Array(t.String(), {
        example: ['authn'],
        description: 'The authenticators installed on the Conjur server',
      }),
    ),
    configured: t.Optional(
      t.Array(t.String(), {
        example: ['authn'],
        description: 'The authenticators configured on the Conjur server',
      }),
    ),
    enabled: t.Optional(
      t.Array(t.String(), {
        example: ['authn'],
        description: 'The authenticators enabled on the Conjur server',
      }),
    ),
  }),
} as const

export type AuthenticatorsModel = {
  [k in keyof typeof AuthenticatorsModel]: UnwrapSchema<(typeof AuthenticatorsModel)[k]>
}
