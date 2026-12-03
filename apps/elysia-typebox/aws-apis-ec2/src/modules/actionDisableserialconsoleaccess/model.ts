import { t, type UnwrapSchema } from 'elysia'

export const ActionDisableserialconsoleaccessModel = {
  GET_DisableSerialConsoleAccessQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisableSerialConsoleAccess'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisableSerialConsoleAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableSerialConsoleAccessQuery: t.Object({
    Action: t.Literal('DisableSerialConsoleAccess'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisableSerialConsoleAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisableserialconsoleaccessModel = {
  [k in keyof typeof ActionDisableserialconsoleaccessModel]: UnwrapSchema<
    (typeof ActionDisableserialconsoleaccessModel)[k]
  >
}
