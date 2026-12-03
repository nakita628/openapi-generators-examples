import { t, type UnwrapSchema } from 'elysia'

export const ActionEnableebsencryptionbydefaultModel = {
  GET_EnableEbsEncryptionByDefaultQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('EnableEbsEncryptionByDefault'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_EnableEbsEncryptionByDefaultHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableEbsEncryptionByDefaultQuery: t.Object({
    Action: t.Literal('EnableEbsEncryptionByDefault'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_EnableEbsEncryptionByDefaultHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnableebsencryptionbydefaultModel = {
  [k in keyof typeof ActionEnableebsencryptionbydefaultModel]: UnwrapSchema<
    (typeof ActionEnableebsencryptionbydefaultModel)[k]
  >
}
