import { Elysia } from 'elysia'
import {
  TypesErrorCauseSchema,
  TypesIndexNameSchema,
  TypesShardFailureSchema,
  TypesShardStatisticsSchema,
  TypesShardsOperationResponseBaseSchema,
  TypesUintSchema,
} from '../../components/schemas'
import { CacheModel } from './model'

export const cache = new Elysia()
  .model({
    TypesErrorCause: TypesErrorCauseSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesShardFailure: TypesShardFailureSchema,
    TypesShardStatistics: TypesShardStatisticsSchema,
    TypesShardsOperationResponseBase: TypesShardsOperationResponseBaseSchema,
    TypesUint: TypesUintSchema,
  })
  .post('/_cache/clear', ({ query }) => { throw new Error('Not implemented') }, {
    query: CacheModel.indicesClearCacheQuery,
    response: { 200: 'TypesShardsOperationResponseBase' },
    detail: {
      tags: ['indices'],
      summary: 'Clear the cache',
      description:
        "Clear the cache of one or more indices.\nFor data streams, the API clears the caches of the stream's backing indices.\n\nBy default, the clear cache API clears all caches.\nTo clear only specific caches, use the `fielddata`, `query`, or `request` parameters.\nTo clear the cache only of specific fields, use the `fields` parameter.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
      operationId: 'indices-clear-cache',
    },
  })
  .post('/:alias/_cache/clear', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CacheModel.indicesClearCache1Params,
    query: CacheModel.indicesClearCache1Query,
    response: { 200: 'TypesShardsOperationResponseBase' },
    detail: {
      tags: ['indices'],
      summary: 'Clear the cache',
      description:
        "Clear the cache of one or more indices.\nFor data streams, the API clears the caches of the stream's backing indices.\n\nBy default, the clear cache API clears all caches.\nTo clear only specific caches, use the `fielddata`, `query`, or `request` parameters.\nTo clear the cache only of specific fields, use the `fields` parameter.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
      operationId: 'indices-clear-cache-1',
    },
  })
