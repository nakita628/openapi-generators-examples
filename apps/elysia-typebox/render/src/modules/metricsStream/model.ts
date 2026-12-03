import { t, type UnwrapSchema } from 'elysia'

export const MetricsStreamModel = {
  getOwnerMetricsStreamParams: t.Object({ ownerId: t.String() }),
  getOwnerMetricsStreamResponse200: t.Unknown(),
  upsertOwnerMetricsStreamParams: t.Object({ ownerId: t.String() }),
  upsertOwnerMetricsStreamBody: t.Object(
    {
      provider: t.Optional(
        t.UnionEnum(
          [
            'BETTER_STACK',
            'GRAFANA',
            'DATADOG',
            'NEW_RELIC',
            'HONEYCOMB',
            'SIGNOZ',
            'GROUNDCOVER',
            'LOGFIRE',
            'CUSTOM',
          ],
          { description: 'Provider to send metrics to', default: undefined },
        ),
      ),
      url: t.Optional(t.String({ description: 'The endpoint URL to stream metrics to' })),
      token: t.Optional(t.String({ description: 'Authentication token for the metrics stream' })),
    },
    { description: 'Input for creating or updating a metrics stream' },
  ),
  upsertOwnerMetricsStreamResponse200: t.Object({
    ownerId: t.String({ description: 'The ID of the owner' }),
    provider: t.Unknown(),
    url: t.String({ description: 'The endpoint URL to stream metrics to' }),
  }),
  deleteOwnerMetricsStreamParams: t.Object({ ownerId: t.String() }),
} as const

export type MetricsStreamModel = {
  [k in keyof typeof MetricsStreamModel]: UnwrapSchema<(typeof MetricsStreamModel)[k]>
}
