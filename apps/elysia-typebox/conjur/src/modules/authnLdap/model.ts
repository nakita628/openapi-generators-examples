import { t, type UnwrapSchema } from 'elysia'

export const AuthnLdapModel = {
  getAPIKeyViaLDAPParams: t.Object({
    service_id: t.String({ pattern: '^[^ :]+$' }),
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
  }),
  getAPIKeyViaLDAPHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  getAccessTokenViaLDAPParams: t.Object({
    service_id: t.String({ pattern: '^[^ :]+$' }),
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
    login: t.Unknown(),
  }),
  getAccessTokenViaLDAPHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
    'accept-encoding': t.Optional(
      t.UnionEnum(['application/json', 'base64'], { default: 'application/json' }),
    ),
  }),
} as const

export type AuthnLdapModel = {
  [k in keyof typeof AuthnLdapModel]: UnwrapSchema<(typeof AuthnLdapModel)[k]>
}
