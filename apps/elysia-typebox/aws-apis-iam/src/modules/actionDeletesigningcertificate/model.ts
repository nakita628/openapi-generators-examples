import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletesigningcertificateModel = {
  GET_DeleteSigningCertificateQuery: t.Object({
    UserName: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 })),
    CertificateId: t.String({ pattern: '[\\w]+', minLength: 24, maxLength: 128 }),
    Action: t.Literal('DeleteSigningCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeleteSigningCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteSigningCertificateQuery: t.Object({
    Action: t.Literal('DeleteSigningCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeleteSigningCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletesigningcertificateModel = {
  [k in keyof typeof ActionDeletesigningcertificateModel]: UnwrapSchema<
    (typeof ActionDeletesigningcertificateModel)[k]
  >
}
