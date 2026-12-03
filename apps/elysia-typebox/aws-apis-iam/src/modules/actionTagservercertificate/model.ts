import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionTagservercertificateModel = {
  GET_TagServerCertificateQuery: t.Object({
    ServerCertificateName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Tags: t.Array(TagSchema, { maxItems: 50 }),
    Action: t.Literal('TagServerCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_TagServerCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_TagServerCertificateQuery: t.Object({
    Action: t.Literal('TagServerCertificate'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_TagServerCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionTagservercertificateModel = {
  [k in keyof typeof ActionTagservercertificateModel]: UnwrapSchema<
    (typeof ActionTagservercertificateModel)[k]
  >
}
