import { t, type UnwrapSchema } from 'elysia'
import { ActionSchema, CertificateSchema } from '../../components/schemas'

export const ActionModifylistenerModel = {
  GET_ModifyListenerQuery: t.Object({
    ListenerArn: t.String(),
    Port: t.Optional(t.Integer({ minimum: 1, maximum: 65535 })),
    Protocol: t.Optional(
      t.UnionEnum(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'], {
        default: undefined,
      }),
    ),
    SslPolicy: t.Optional(t.String()),
    Certificates: t.Optional(t.Array(CertificateSchema)),
    DefaultActions: t.Optional(t.Array(ActionSchema)),
    AlpnPolicy: t.Optional(t.Array(t.String())),
    Action: t.Literal('ModifyListener'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_ModifyListenerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyListenerQuery: t.Object({
    Action: t.Literal('ModifyListener'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_ModifyListenerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifylistenerModel = {
  [k in keyof typeof ActionModifylistenerModel]: UnwrapSchema<(typeof ActionModifylistenerModel)[k]>
}
