import { t, type UnwrapSchema } from 'elysia'

export const ActionGetconsoleoutputModel = {
  GET_GetConsoleOutputQuery: t.Object({
    InstanceId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Latest: t.Optional(t.Boolean()),
    Action: t.Literal('GetConsoleOutput'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetConsoleOutputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetConsoleOutputQuery: t.Object({
    Action: t.Literal('GetConsoleOutput'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetConsoleOutputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetconsoleoutputModel = {
  [k in keyof typeof ActionGetconsoleoutputModel]: UnwrapSchema<
    (typeof ActionGetconsoleoutputModel)[k]
  >
}
