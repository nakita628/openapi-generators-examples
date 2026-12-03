import { t, type UnwrapSchema } from 'elysia'

export const ActionGetcredentialreportModel = {
  GET_GetCredentialReportQuery: t.Object({
    Action: t.Literal('GetCredentialReport'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetCredentialReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetCredentialReportQuery: t.Object({
    Action: t.Literal('GetCredentialReport'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetCredentialReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetcredentialreportModel = {
  [k in keyof typeof ActionGetcredentialreportModel]: UnwrapSchema<
    (typeof ActionGetcredentialreportModel)[k]
  >
}
