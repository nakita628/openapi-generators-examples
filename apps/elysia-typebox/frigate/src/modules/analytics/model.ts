import { t, type UnwrapSchema } from 'elysia'

export const AnalyticsModel = {
  get_analytics_preview_analytics_preview_getResponse200: t.Unknown(),
} as const

export type AnalyticsModel = {
  [k in keyof typeof AnalyticsModel]: UnwrapSchema<(typeof AnalyticsModel)[k]>
}
