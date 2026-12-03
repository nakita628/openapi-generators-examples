import { t, type UnwrapSchema } from 'elysia'
import {
  TypesClusterStatisticsSchema,
  TypesIdSchema,
  TypesShardStatisticsSchema,
  TypesQueryDslQueryContainerSchema,
} from '../../components/schemas'

export const PitModel = {
  closePointInTimeBody: t.Object({ id: TypesIdSchema }),
  closePointInTimeResponse200: t.Object({
    succeeded: t.Boolean({
      description:
        'If `true`, all search contexts associated with the point-in-time ID were successfully closed.',
    }),
    num_freed: t.Number({
      description: 'The number of search contexts that were successfully closed.',
    }),
  }),
  closePointInTimeResponse404: t.Object({ succeeded: t.Boolean(), num_freed: t.Number() }),
  openPointInTimeParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  openPointInTimeQuery: t.Object({
    keep_alive: t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
      externalDocs: {
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
      },
      description:
        'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
    }),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    preference: t.Optional(t.String()),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    allow_partial_search_results: t.Optional(t.Boolean({ default: false })),
    max_concurrent_shard_requests: t.Optional(t.Number({ default: 5 })),
  }),
  openPointInTimeBody: t.Object({ index_filter: t.Optional(TypesQueryDslQueryContainerSchema) }),
  openPointInTimeResponse200: t.Object({
    _shards: TypesShardStatisticsSchema,
    id: TypesIdSchema,
    _clusters: t.Optional(TypesClusterStatisticsSchema),
  }),
} as const

export type PitModel = { [k in keyof typeof PitModel]: UnwrapSchema<(typeof PitModel)[k]> }
