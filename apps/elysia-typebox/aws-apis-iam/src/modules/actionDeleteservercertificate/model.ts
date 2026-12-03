import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteservercertificateModel = {
  GET_DeleteServerCertificateQuery: t.Object({
    ServerCertificateName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Action: t.Literal('DeleteServerCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeleteServerCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteServerCertificateQuery: t.Object({
    Action: t.Literal('DeleteServerCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeleteServerCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteservercertificateModel = {
  [k in keyof typeof ActionDeleteservercertificateModel]: UnwrapSchema<
    (typeof ActionDeleteservercertificateModel)[k]
  >
}
