import { t, type UnwrapSchema } from 'elysia'

export const MetricsModel = {
  GetMetricsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type MetricsModel = {
  [k in keyof typeof MetricsModel]: UnwrapSchema<(typeof MetricsModel)[k]>
}
