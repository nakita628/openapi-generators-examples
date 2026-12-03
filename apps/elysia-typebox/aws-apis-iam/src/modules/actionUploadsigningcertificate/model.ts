import { t, type UnwrapSchema } from 'elysia'

export const ActionUploadsigningcertificateModel = {
  GET_UploadSigningCertificateQuery: t.Object({
    UserName: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 })),
    CertificateBody: t.String({
      pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
      minLength: 1,
      maxLength: 16384,
    }),
    Action: t.Literal('UploadSigningCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UploadSigningCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UploadSigningCertificateQuery: t.Object({
    Action: t.Literal('UploadSigningCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UploadSigningCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUploadsigningcertificateModel = {
  [k in keyof typeof ActionUploadsigningcertificateModel]: UnwrapSchema<
    (typeof ActionUploadsigningcertificateModel)[k]
  >
}
