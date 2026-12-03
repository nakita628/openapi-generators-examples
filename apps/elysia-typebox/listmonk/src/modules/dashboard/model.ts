import { t, type UnwrapSchema } from 'elysia'
import { DashboardChartSchema, DashboardCountSchema } from '../../components/schemas'

export const DashboardModel = {
  getDashboardChartsResponse200: t.Object({ data: t.Optional(DashboardChartSchema) }),
  getDashboardCountsResponse200: t.Object({ data: t.Optional(DashboardCountSchema) }),
} as const

export type DashboardModel = {
  [k in keyof typeof DashboardModel]: UnwrapSchema<(typeof DashboardModel)[k]>
}
