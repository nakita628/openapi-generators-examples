import { t, type UnwrapSchema } from 'elysia'

export const ActionStopactivitystreamModel = {
  GET_StopActivityStreamQuery: t.Object({
    ResourceArn: t.String(),
    ApplyImmediately: t.Optional(t.Boolean()),
    Action: t.Literal('StopActivityStream'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_StopActivityStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StopActivityStreamQuery: t.Object({
    Action: t.Literal('StopActivityStream'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_StopActivityStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStopactivitystreamModel = {
  [k in keyof typeof ActionStopactivitystreamModel]: UnwrapSchema<
    (typeof ActionStopactivitystreamModel)[k]
  >
}
