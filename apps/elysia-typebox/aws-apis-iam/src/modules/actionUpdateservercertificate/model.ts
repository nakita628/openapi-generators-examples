import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateservercertificateModel = {
  GET_UpdateServerCertificateQuery: t.Object({
    ServerCertificateName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    NewPath: t.Optional(
      t.String({
        pattern: '(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)',
        minLength: 1,
        maxLength: 512,
      }),
    ),
    NewServerCertificateName: t.Optional(
      t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    ),
    Action: t.Literal('UpdateServerCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UpdateServerCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateServerCertificateQuery: t.Object({
    Action: t.Literal('UpdateServerCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UpdateServerCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateservercertificateModel = {
  [k in keyof typeof ActionUpdateservercertificateModel]: UnwrapSchema<
    (typeof ActionUpdateservercertificateModel)[k]
  >
}
