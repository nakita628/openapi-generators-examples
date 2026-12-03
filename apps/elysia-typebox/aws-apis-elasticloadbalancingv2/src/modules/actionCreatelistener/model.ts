import { t, type UnwrapSchema } from 'elysia'
import { ActionSchema, CertificateSchema, TagSchema } from '../../components/schemas'

export const ActionCreatelistenerModel = {
  GET_CreateListenerQuery: t.Object({
    LoadBalancerArn: t.String(),
    Protocol: t.Optional(
      t.UnionEnum(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'], {
        default: undefined,
      }),
    ),
    Port: t.Optional(t.Integer({ minimum: 1, maximum: 65535 })),
    SslPolicy: t.Optional(t.String()),
    Certificates: t.Optional(t.Array(CertificateSchema)),
    DefaultActions: t.Array(ActionSchema),
    AlpnPolicy: t.Optional(t.Array(t.String())),
    Tags: t.Optional(t.Array(TagSchema, { minItems: 1 })),
    Action: t.Literal('CreateListener'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_CreateListenerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateListenerQuery: t.Object({
    Action: t.Literal('CreateListener'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_CreateListenerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatelistenerModel = {
  [k in keyof typeof ActionCreatelistenerModel]: UnwrapSchema<(typeof ActionCreatelistenerModel)[k]>
}
