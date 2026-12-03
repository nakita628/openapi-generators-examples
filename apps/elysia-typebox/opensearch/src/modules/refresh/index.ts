import { Elysia } from 'elysia'
import {
  CommonErrorCauseSchema,
  CommonShardSearchFailureSchema,
  CommonShardStatisticsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
  CommonUintSchema,
} from '../../components/schemas'
import { RefreshModel } from './model'

export const refresh = new Elysia()
  .model({
    CommonErrorCause: CommonErrorCauseSchema,
    CommonShardSearchFailure: CommonShardSearchFailureSchema,
    CommonShardStatistics: CommonShardStatisticsSchema,
    CommonShardsOperationResponseBase: CommonShardsOperationResponseBaseSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonUint: CommonUintSchema,
  })
  .get('/_refresh', ({ query }) => { throw new Error('Not implemented') }, {
    query: RefreshModel.indicesRefresh0Query,
    response: { 200: 'CommonShardsOperationResponseBase' },
    detail: {
      tags: [],
      description: 'Performs the refresh operation in one or more indexes.',
      operationId: 'indices.refresh.0',
    },
  })
  .post('/_refresh', ({ query }) => { throw new Error('Not implemented') }, {
    query: RefreshModel.indicesRefresh1Query,
    response: { 200: 'CommonShardsOperationResponseBase' },
    detail: {
      tags: [],
      description: 'Performs the refresh operation in one or more indexes.',
      operationId: 'indices.refresh.1',
    },
  })
  .get('/:alias/_refresh', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RefreshModel.indicesRefresh2Params,
    query: RefreshModel.indicesRefresh2Query,
    response: { 200: 'CommonShardsOperationResponseBase' },
    detail: {
      tags: [],
      description: 'Performs the refresh operation in one or more indexes.',
      operationId: 'indices.refresh.2',
    },
  })
  .post('/:alias/_refresh', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RefreshModel.indicesRefresh3Params,
    query: RefreshModel.indicesRefresh3Query,
    response: { 200: 'CommonShardsOperationResponseBase' },
    detail: {
      tags: [],
      description: 'Performs the refresh operation in one or more indexes.',
      operationId: 'indices.refresh.3',
    },
  })
