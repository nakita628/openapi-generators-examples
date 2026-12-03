import { t, type UnwrapSchema } from 'elysia'
import { CertificateSchema } from '../../components/schemas'

export const ActionAddlistenercertificatesModel = {
  GET_AddListenerCertificatesQuery: t.Object({
    ListenerArn: t.String(),
    Certificates: t.Array(CertificateSchema),
    Action: t.Literal('AddListenerCertificates'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_AddListenerCertificatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AddListenerCertificatesQuery: t.Object({
    Action: t.Literal('AddListenerCertificates'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_AddListenerCertificatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAddlistenercertificatesModel = {
  [k in keyof typeof ActionAddlistenercertificatesModel]: UnwrapSchema<
    (typeof ActionAddlistenercertificatesModel)[k]
  >
}
