import { t, type UnwrapSchema } from 'elysia'

export const MetricsModel = { metrics_metrics_getResponse200: t.Unknown() } as const

export type MetricsModel = {
  [k in keyof typeof MetricsModel]: UnwrapSchema<(typeof MetricsModel)[k]>
}
