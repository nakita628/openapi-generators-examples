import { Elysia } from 'elysia'
import {
  TypesErrorCauseSchema,
  TypesIndexNameSchema,
  TypesShardFailureSchema,
  TypesShardStatisticsSchema,
  TypesUintSchema,
  IndicesFieldUsageStatsFieldsUsageBodySchema,
} from '../../components/schemas'
import { FieldUsageStatsModel } from './model'

export const fieldUsageStats = new Elysia()
  .model({
    TypesErrorCause: TypesErrorCauseSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesShardFailure: TypesShardFailureSchema,
    TypesShardStatistics: TypesShardStatisticsSchema,
    TypesUint: TypesUintSchema,
    IndicesFieldUsageStatsFieldsUsageBody: IndicesFieldUsageStatsFieldsUsageBodySchema,
  })
  .get('/:alias/_field_usage_stats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FieldUsageStatsModel.indicesFieldUsageStatsParams,
    query: FieldUsageStatsModel.indicesFieldUsageStatsQuery,
    response: { 200: 'IndicesFieldUsageStatsFieldsUsageBody' },
    detail: {
      tags: ['indices'],
      summary: 'Get field usage stats',
      description:
        'Get field usage information for each shard and field of an index.\nField usage statistics are automatically captured when queries are running on a cluster.\nA shard-level search request that accesses a given field, even if multiple times during that request, is counted as a single use.\n\nThe response body reports the per-shard usage count of the data structures that back the fields in the index.\nA given request will increment each count by a maximum value of 1, even if the request accesses the same field multiple times.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      operationId: 'indices-field-usage-stats',
    },
  })
