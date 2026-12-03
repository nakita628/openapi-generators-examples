import { t, type UnwrapSchema } from 'elysia'
import { AnalyticsQueryResultSchema } from '../../components/schemas'

export const AnalyticsModel = {
  AnalyticsController_queryResponse200: t.Array(AnalyticsQueryResultSchema),
} as const

export type AnalyticsModel = {
  [k in keyof typeof AnalyticsModel]: UnwrapSchema<(typeof AnalyticsModel)[k]>
}
