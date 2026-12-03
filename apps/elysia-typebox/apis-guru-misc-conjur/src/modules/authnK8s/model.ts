import { t, type UnwrapSchema } from 'elysia'

export const AuthnK8sModel = {
  k8sInjectClientCertParams: t.Object({ service_id: t.String() }),
  k8sInjectClientCertHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
    'host-id-prefix': t.Optional(t.String()),
  }),
  getAccessTokenViaKubernetesParams: t.Object({
    service_id: t.String(),
    account: t.String({ minLength: 1, example: 'default', description: 'Conjur account name' }),
    login: t.Unknown(),
  }),
  getAccessTokenViaKubernetesHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
    'accept-encoding': t.Optional(
      t.UnionEnum(['application/json', 'base64'], { default: 'application/json' }),
    ),
  }),
} as const

export type AuthnK8sModel = {
  [k in keyof typeof AuthnK8sModel]: UnwrapSchema<(typeof AuthnK8sModel)[k]>
}
