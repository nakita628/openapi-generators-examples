import { t, type UnwrapSchema } from 'elysia'

export const ActionGetebsencryptionbydefaultModel = {
  GET_GetEbsEncryptionByDefaultQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetEbsEncryptionByDefault'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetEbsEncryptionByDefaultHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetEbsEncryptionByDefaultQuery: t.Object({
    Action: t.Literal('GetEbsEncryptionByDefault'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetEbsEncryptionByDefaultHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetebsencryptionbydefaultModel = {
  [k in keyof typeof ActionGetebsencryptionbydefaultModel]: UnwrapSchema<
    (typeof ActionGetebsencryptionbydefaultModel)[k]
  >
}
