import { t, type UnwrapSchema } from 'elysia'
import { StatisticsSchema } from '../../components/schemas'

export const StatisticsModel = {
  getStatisticsQuery: t.Object({ from: t.Date(), to: t.Date() }),
  getStatisticsResponse200: t.Array(StatisticsSchema),
} as const

export type StatisticsModel = {
  [k in keyof typeof StatisticsModel]: UnwrapSchema<(typeof StatisticsModel)[k]>
}
