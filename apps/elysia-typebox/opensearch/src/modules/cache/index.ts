import { Elysia } from 'elysia'
import {
  CommonErrorCauseSchema,
  CommonShardSearchFailureSchema,
  CommonShardStatisticsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
  CommonUintSchema,
} from '../../components/schemas'
import { CacheModel } from './model'

export const cache = new Elysia()
  .model({
    CommonErrorCause: CommonErrorCauseSchema,
    CommonShardSearchFailure: CommonShardSearchFailureSchema,
    CommonShardStatistics: CommonShardStatisticsSchema,
    CommonShardsOperationResponseBase: CommonShardsOperationResponseBaseSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonUint: CommonUintSchema,
  })
  .post('/_cache/clear', ({ query }) => { throw new Error('Not implemented') }, {
    query: CacheModel.indicesClearCache0Query,
    response: { 200: 'CommonShardsOperationResponseBase' },
    detail: {
      tags: [],
      description: 'Clears all or specific caches for one or more indexes.',
      operationId: 'indices.clear_cache.0',
    },
  })
  .post('/:alias/_cache/clear', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CacheModel.indicesClearCache1Params,
    query: CacheModel.indicesClearCache1Query,
    response: { 200: 'CommonShardsOperationResponseBase' },
    detail: {
      tags: [],
      description: 'Clears all or specific caches for one or more indexes.',
      operationId: 'indices.clear_cache.1',
    },
  })
