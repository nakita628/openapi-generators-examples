import { t, type UnwrapSchema } from 'elysia'

export const AuthnK8sModel = {
  k8sInjectClientCertParams: t.Object({ service_id: t.String({ pattern: '^[^ :]+$' }) }),
  k8sInjectClientCertHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
    'host-id-prefix': t.Optional(
      t.String({ example: 'host/conjur/authn-k8s/my-authenticator-id/apps' }),
    ),
  }),
  getAccessTokenViaKubernetesParams: t.Object({
    service_id: t.String({ pattern: '^[^ :]+$' }),
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
    login: t.Unknown(),
  }),
  getAccessTokenViaKubernetesHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
    'accept-encoding': t.Optional(
      t.UnionEnum(['application/json', 'base64'], { default: 'application/json' }),
    ),
  }),
} as const

export type AuthnK8sModel = {
  [k in keyof typeof AuthnK8sModel]: UnwrapSchema<(typeof AuthnK8sModel)[k]>
}
