import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatehsmclientcertificateModel = {
  GET_CreateHsmClientCertificateQuery: t.Object({
    HsmClientCertificateIdentifier: t.String({ maxLength: 2147483647 }),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CreateHsmClientCertificate'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateHsmClientCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateHsmClientCertificateQuery: t.Object({
    Action: t.Literal('CreateHsmClientCertificate'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateHsmClientCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatehsmclientcertificateModel = {
  [k in keyof typeof ActionCreatehsmclientcertificateModel]: UnwrapSchema<
    (typeof ActionCreatehsmclientcertificateModel)[k]
  >
}
