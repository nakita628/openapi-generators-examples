import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndicesStatsIndicesStatsSchema,
  TypesCommonStatsFlagsSchema,
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesLevelSchema,
  TypesShardStatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure
    .input(
      type({
        'completion_fields?': TypesFieldsSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'fielddata_fields?': TypesFieldsSchema,
        'fields?': TypesFieldsSchema,
        'forbid_closed_indices?': 'boolean',
        'groups?': 'string | string[]',
        'include_auto_calibration?': 'boolean',
        'include_segment_file_sizes?': 'boolean',
        'include_unloaded_segments?': 'boolean',
        'level?': TypesLevelSchema,
      }),
    )
    .output(
      type({
        'indices?': type({ '[string]': IndicesStatsIndicesStatsSchema }),
        _shards: TypesShardStatisticsSchema,
        _all: IndicesStatsIndicesStatsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsMetric: t.procedure
    .input(
      type({
        metric: TypesCommonStatsFlagsSchema,
        'completion_fields?': TypesFieldsSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'fielddata_fields?': TypesFieldsSchema,
        'fields?': TypesFieldsSchema,
        'forbid_closed_indices?': 'boolean',
        'groups?': 'string | string[]',
        'include_auto_calibration?': 'boolean',
        'include_segment_file_sizes?': 'boolean',
        'include_unloaded_segments?': 'boolean',
        'level?': TypesLevelSchema,
      }),
    )
    .output(
      type({
        'indices?': type({ '[string]': IndicesStatsIndicesStatsSchema }),
        _shards: TypesShardStatisticsSchema,
        _all: IndicesStatsIndicesStatsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
