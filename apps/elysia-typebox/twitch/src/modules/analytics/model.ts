import { t, type UnwrapSchema } from 'elysia'

export const AnalyticsModel = {
  getExtensionAnalyticsQuery: t.Object({
    extension_id: t.Optional(t.String()),
    type: t.Optional(t.Literal('overview_v2')),
    started_at: t.Optional(t.Date()),
    ended_at: t.Optional(t.Date()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
  getGameAnalyticsQuery: t.Object({
    game_id: t.Optional(t.String()),
    type: t.Optional(t.Literal('overview_v2')),
    started_at: t.Optional(t.Date()),
    ended_at: t.Optional(t.Date()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
} as const

export type AnalyticsModel = {
  [k in keyof typeof AnalyticsModel]: UnwrapSchema<(typeof AnalyticsModel)[k]>
}
