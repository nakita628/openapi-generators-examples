import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletehsmclientcertificateModel = {
  GET_DeleteHsmClientCertificateQuery: t.Object({
    HsmClientCertificateIdentifier: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('DeleteHsmClientCertificate'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DeleteHsmClientCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteHsmClientCertificateQuery: t.Object({
    Action: t.Literal('DeleteHsmClientCertificate'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DeleteHsmClientCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletehsmclientcertificateModel = {
  [k in keyof typeof ActionDeletehsmclientcertificateModel]: UnwrapSchema<
    (typeof ActionDeletehsmclientcertificateModel)[k]
  >
}
