import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalSearchTypesHitsMetadataSchema,
  TypesShardStatisticsSchema,
  TypesAggregationsAggregateSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesQueryDslQueryContainerSchema,
} from '../../components/schemas'

export const RollupSearchModel = {
  rollupRollupSearchParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  rollupRollupSearchQuery: t.Object({
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
  }),
  rollupRollupSearchBody: t.Object({
    aggregations: t.Optional(
      t.Record(t.String(), TypesAggregationsAggregationContainerSchema, {
        externalDocs: {
          url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
        },
        description: 'Specifies aggregations.',
      }),
    ),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    size: t.Optional(
      t.Number({ description: 'Must be zero if set, as rollups work on pre-aggregated data.' }),
    ),
  }),
  rollupRollupSearchResponse200: t.Object({
    took: t.Number(),
    timed_out: t.Boolean(),
    terminated_early: t.Optional(t.Boolean()),
    _shards: TypesShardStatisticsSchema,
    hits: GlobalSearchTypesHitsMetadataSchema,
    aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregateSchema)),
  }),
  rollupRollupSearch1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  rollupRollupSearch1Query: t.Object({
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
  }),
  rollupRollupSearch1Body: t.Object({
    aggregations: t.Optional(
      t.Record(t.String(), TypesAggregationsAggregationContainerSchema, {
        externalDocs: {
          url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
        },
        description: 'Specifies aggregations.',
      }),
    ),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    size: t.Optional(
      t.Number({ description: 'Must be zero if set, as rollups work on pre-aggregated data.' }),
    ),
  }),
  rollupRollupSearch1Response200: t.Object({
    took: t.Number(),
    timed_out: t.Boolean(),
    terminated_early: t.Optional(t.Boolean()),
    _shards: TypesShardStatisticsSchema,
    hits: GlobalSearchTypesHitsMetadataSchema,
    aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregateSchema)),
  }),
} as const

export type RollupSearchModel = {
  [k in keyof typeof RollupSearchModel]: UnwrapSchema<(typeof RollupSearchModel)[k]>
}
