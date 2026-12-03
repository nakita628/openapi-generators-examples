import { Elysia } from 'elysia'
import {
  CommonErrorCauseSchema,
  CommonShardSearchFailureSchema,
  CommonShardStatisticsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
  CommonUintSchema,
} from '../../components/schemas'
import { FlushModel } from './model'

export const flush = new Elysia()
  .model({
    CommonErrorCause: CommonErrorCauseSchema,
    CommonShardSearchFailure: CommonShardSearchFailureSchema,
    CommonShardStatistics: CommonShardStatisticsSchema,
    CommonShardsOperationResponseBase: CommonShardsOperationResponseBaseSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonUint: CommonUintSchema,
  })
  .get('/_flush', ({ query }) => { throw new Error('Not implemented') }, {
    query: FlushModel.indicesFlush0Query,
    response: { 200: 'CommonShardsOperationResponseBase' },
    detail: {
      tags: [],
      description: 'Performs the flush operation on one or more indexes.',
      operationId: 'indices.flush.0',
    },
  })
  .post('/_flush', ({ query }) => { throw new Error('Not implemented') }, {
    query: FlushModel.indicesFlush1Query,
    response: { 200: 'CommonShardsOperationResponseBase' },
    detail: {
      tags: [],
      description: 'Performs the flush operation on one or more indexes.',
      operationId: 'indices.flush.1',
    },
  })
  .get('/:alias/_flush', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FlushModel.indicesFlush2Params,
    query: FlushModel.indicesFlush2Query,
    response: { 200: 'CommonShardsOperationResponseBase' },
    detail: {
      tags: [],
      description: 'Performs the flush operation on one or more indexes.',
      operationId: 'indices.flush.2',
    },
  })
  .post('/:alias/_flush', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FlushModel.indicesFlush3Params,
    query: FlushModel.indicesFlush3Query,
    response: { 200: 'CommonShardsOperationResponseBase' },
    detail: {
      tags: [],
      description: 'Performs the flush operation on one or more indexes.',
      operationId: 'indices.flush.3',
    },
  })
