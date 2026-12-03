import { t, type UnwrapSchema } from 'elysia'

export const ActionGetconsolescreenshotModel = {
  GET_GetConsoleScreenshotQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InstanceId: t.String(),
    WakeUp: t.Optional(t.Boolean()),
    Action: t.Literal('GetConsoleScreenshot'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetConsoleScreenshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetConsoleScreenshotQuery: t.Object({
    Action: t.Literal('GetConsoleScreenshot'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetConsoleScreenshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetconsolescreenshotModel = {
  [k in keyof typeof ActionGetconsolescreenshotModel]: UnwrapSchema<
    (typeof ActionGetconsolescreenshotModel)[k]
  >
}
