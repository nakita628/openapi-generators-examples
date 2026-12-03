import { t, type UnwrapSchema } from 'elysia'

export const ActionGeneratecredentialreportModel = {
  GET_GenerateCredentialReportQuery: t.Object({
    Action: t.Literal('GenerateCredentialReport'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GenerateCredentialReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GenerateCredentialReportQuery: t.Object({
    Action: t.Literal('GenerateCredentialReport'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GenerateCredentialReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGeneratecredentialreportModel = {
  [k in keyof typeof ActionGeneratecredentialreportModel]: UnwrapSchema<
    (typeof ActionGeneratecredentialreportModel)[k]
  >
}
