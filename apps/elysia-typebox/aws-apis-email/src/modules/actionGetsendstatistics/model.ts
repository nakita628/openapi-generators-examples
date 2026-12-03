import { t, type UnwrapSchema } from 'elysia'

export const ActionGetsendstatisticsModel = {
  GET_GetSendStatisticsQuery: t.Object({
    Action: t.Literal('GetSendStatistics'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_GetSendStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetSendStatisticsQuery: t.Object({
    Action: t.Literal('GetSendStatistics'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_GetSendStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetsendstatisticsModel = {
  [k in keyof typeof ActionGetsendstatisticsModel]: UnwrapSchema<
    (typeof ActionGetsendstatisticsModel)[k]
  >
}
