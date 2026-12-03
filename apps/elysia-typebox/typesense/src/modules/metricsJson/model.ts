import { t, type UnwrapSchema } from 'elysia'

export const MetricsJsonModel = { retrieveMetricsResponse200: t.Object({}) } as const

export type MetricsJsonModel = {
  [k in keyof typeof MetricsJsonModel]: UnwrapSchema<(typeof MetricsJsonModel)[k]>
}
