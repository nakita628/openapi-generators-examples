import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  enableAuthenticatorParams: t.Object({
    authenticator: t.UnionEnum(
      [
        'authn-iam',
        'authn-oidc',
        'authn-ldap',
        'authn-k8s',
        'authn-gcp',
        'authn-azure',
        'authn-jwt',
      ],
      { default: undefined },
    ),
    service_id: t.String(),
  }),
  enableAuthenticatorHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  enableAuthenticatorBody: t.Object({ enabled: t.Optional(t.BooleanString()) }),
  enableAuthenticatorInstanceParams: t.Object({
    authenticator: t.Unknown(),
    service_id: t.String({ pattern: '^[^ :]+$' }),
    account: t.String(),
  }),
  enableAuthenticatorInstanceHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  enableAuthenticatorInstanceBody: t.Unknown(),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
