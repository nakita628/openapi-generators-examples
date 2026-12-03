import { t, type UnwrapSchema } from 'elysia'

export const ActionDisableebsencryptionbydefaultModel = {
  GET_DisableEbsEncryptionByDefaultQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisableEbsEncryptionByDefault'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisableEbsEncryptionByDefaultHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableEbsEncryptionByDefaultQuery: t.Object({
    Action: t.Literal('DisableEbsEncryptionByDefault'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisableEbsEncryptionByDefaultHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisableebsencryptionbydefaultModel = {
  [k in keyof typeof ActionDisableebsencryptionbydefaultModel]: UnwrapSchema<
    (typeof ActionDisableebsencryptionbydefaultModel)[k]
  >
}
