import { t, type UnwrapSchema } from 'elysia'

export const ActionEnableserialconsoleaccessModel = {
  GET_EnableSerialConsoleAccessQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('EnableSerialConsoleAccess'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_EnableSerialConsoleAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableSerialConsoleAccessQuery: t.Object({
    Action: t.Literal('EnableSerialConsoleAccess'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_EnableSerialConsoleAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnableserialconsoleaccessModel = {
  [k in keyof typeof ActionEnableserialconsoleaccessModel]: UnwrapSchema<
    (typeof ActionEnableserialconsoleaccessModel)[k]
  >
}
