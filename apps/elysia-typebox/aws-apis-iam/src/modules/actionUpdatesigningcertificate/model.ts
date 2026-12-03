import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdatesigningcertificateModel = {
  GET_UpdateSigningCertificateQuery: t.Object({
    UserName: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 })),
    CertificateId: t.String({ pattern: '[\\w]+', minLength: 24, maxLength: 128 }),
    Status: t.UnionEnum(['Active', 'Inactive'], { default: undefined }),
    Action: t.Literal('UpdateSigningCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UpdateSigningCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateSigningCertificateQuery: t.Object({
    Action: t.Literal('UpdateSigningCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UpdateSigningCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdatesigningcertificateModel = {
  [k in keyof typeof ActionUpdatesigningcertificateModel]: UnwrapSchema<
    (typeof ActionUpdatesigningcertificateModel)[k]
  >
}
