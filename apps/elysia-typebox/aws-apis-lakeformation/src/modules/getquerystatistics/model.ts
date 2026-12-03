import { t, type UnwrapSchema } from 'elysia'

export const GetquerystatisticsModel = {
  GetQueryStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetQueryStatisticsBody: t.Object({
    QueryId: t.String({
      minLength: 36,
      maxLength: 36,
      description: 'The ID of the plan query operation.',
    }),
  }),
} as const

export type GetquerystatisticsModel = {
  [k in keyof typeof GetquerystatisticsModel]: UnwrapSchema<(typeof GetquerystatisticsModel)[k]>
}
