import { t, type UnwrapSchema } from 'elysia'

export const ActionGetservercertificateModel = {
  GET_GetServerCertificateQuery: t.Object({
    ServerCertificateName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Action: t.Literal('GetServerCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetServerCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetServerCertificateQuery: t.Object({
    Action: t.Literal('GetServerCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetServerCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetservercertificateModel = {
  [k in keyof typeof ActionGetservercertificateModel]: UnwrapSchema<
    (typeof ActionGetservercertificateModel)[k]
  >
}
