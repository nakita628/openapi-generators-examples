import { t, type UnwrapSchema } from 'elysia'

export const ActionGetserialconsoleaccessstatusModel = {
  GET_GetSerialConsoleAccessStatusQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetSerialConsoleAccessStatus'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetSerialConsoleAccessStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetSerialConsoleAccessStatusQuery: t.Object({
    Action: t.Literal('GetSerialConsoleAccessStatus'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetSerialConsoleAccessStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetserialconsoleaccessstatusModel = {
  [k in keyof typeof ActionGetserialconsoleaccessstatusModel]: UnwrapSchema<
    (typeof ActionGetserialconsoleaccessstatusModel)[k]
  >
}
