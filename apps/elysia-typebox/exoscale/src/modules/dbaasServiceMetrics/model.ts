import { t, type UnwrapSchema } from 'elysia'

export const DbaasServiceMetricsModel = {
  getDbaasServiceMetricsParams: t.Object({ 'service-name': t.String() }),
  getDbaasServiceMetricsBody: t.Object({
    period: t.Optional(
      t.UnionEnum(['hour', 'week', 'year', 'month', 'day'], {
        description: 'Metrics time period (default: hour)',
        default: undefined,
      }),
    ),
  }),
  getDbaasServiceMetricsResponse200: t.Object({ metrics: t.Optional(t.Object({})) }),
} as const

export type DbaasServiceMetricsModel = {
  [k in keyof typeof DbaasServiceMetricsModel]: UnwrapSchema<(typeof DbaasServiceMetricsModel)[k]>
}
