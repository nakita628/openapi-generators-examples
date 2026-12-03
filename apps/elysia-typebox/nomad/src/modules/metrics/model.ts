import { t, type UnwrapSchema } from 'elysia'

export const MetricsModel = {
  GetMetricsSummaryQuery: t.Object({ format: t.Optional(t.String()) }),
} as const

export type MetricsModel = {
  [k in keyof typeof MetricsModel]: UnwrapSchema<(typeof MetricsModel)[k]>
}
