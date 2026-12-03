import { t, type UnwrapSchema } from 'elysia'

export const MetricsModel = {
  GetMetricsQuery: t.Object({ format: t.Optional(t.String()) }),
  GetMetricsResponse200: t.Object({}),
} as const

export type MetricsModel = {
  [k in keyof typeof MetricsModel]: UnwrapSchema<(typeof MetricsModel)[k]>
}
