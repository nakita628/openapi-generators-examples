import { t, type UnwrapSchema } from 'elysia'

export const ActionModifycertificatesModel = {
  GET_ModifyCertificatesQuery: t.Object({
    CertificateIdentifier: t.Optional(t.String()),
    RemoveCustomerOverride: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyCertificates'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyCertificatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyCertificatesQuery: t.Object({
    Action: t.Literal('ModifyCertificates'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyCertificatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifycertificatesModel = {
  [k in keyof typeof ActionModifycertificatesModel]: UnwrapSchema<
    (typeof ActionModifycertificatesModel)[k]
  >
}
