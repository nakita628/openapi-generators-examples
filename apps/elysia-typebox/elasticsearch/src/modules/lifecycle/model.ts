import { t, type UnwrapSchema } from 'elysia'
import {
  TypesDurationValueUnitMillisSchema,
  IndicesExplainDataLifecycleDataStreamLifecycleExplainSchema,
  IndicesGetDataLifecycleStatsDataStreamStatsSchema,
} from '../../components/schemas'

export const LifecycleModel = {
  indicesExplainDataLifecycleParams: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())]),
  }),
  indicesExplainDataLifecycleQuery: t.Object({
    include_defaults: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  indicesExplainDataLifecycleResponse200: t.Object({
    indices: t.Record(t.String(), IndicesExplainDataLifecycleDataStreamLifecycleExplainSchema),
  }),
  indicesGetDataLifecycleStatsResponse200: t.Object({
    data_stream_count: t.Number({
      description:
        'The count of data streams currently being managed by the data stream lifecycle.',
    }),
    data_streams: t.Array(IndicesGetDataLifecycleStatsDataStreamStatsSchema, {
      description:
        'Information about the data streams that are managed by the data stream lifecycle.',
    }),
    last_run_duration_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
    time_between_starts_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
  }),
} as const

export type LifecycleModel = {
  [k in keyof typeof LifecycleModel]: UnwrapSchema<(typeof LifecycleModel)[k]>
}
