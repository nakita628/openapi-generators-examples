import { t, type UnwrapSchema } from 'elysia'

export const ActionListsigningcertificatesModel = {
  GET_ListSigningCertificatesQuery: t.Object({
    UserName: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 })),
    Marker: t.Optional(t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 320 })),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    Action: t.Literal('ListSigningCertificates'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ListSigningCertificatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListSigningCertificatesQuery: t.Object({
    MaxItems: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('ListSigningCertificates'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ListSigningCertificatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListsigningcertificatesModel = {
  [k in keyof typeof ActionListsigningcertificatesModel]: UnwrapSchema<
    (typeof ActionListsigningcertificatesModel)[k]
  >
}
