import { Elysia } from 'elysia'
import {
  CommonErrorCauseSchema,
  CommonShardSearchFailureSchema,
  CommonShardStatisticsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
  CommonUintSchema,
} from '../../components/schemas'
import { ForcemergeModel } from './model'

export const forcemerge = new Elysia()
  .model({
    CommonErrorCause: CommonErrorCauseSchema,
    CommonShardSearchFailure: CommonShardSearchFailureSchema,
    CommonShardStatistics: CommonShardStatisticsSchema,
    CommonShardsOperationResponseBase: CommonShardsOperationResponseBaseSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonUint: CommonUintSchema,
  })
  .post('/_forcemerge', ({ query }) => { throw new Error('Not implemented') }, {
    query: ForcemergeModel.indicesForcemerge0Query,
    response: { 200: ForcemergeModel.indicesForcemerge0Response200 },
    detail: {
      tags: [],
      description: 'Performs the force merge operation on one or more indexes.',
      operationId: 'indices.forcemerge.0',
    },
  })
  .post('/:alias/_forcemerge', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ForcemergeModel.indicesForcemerge1Params,
    query: ForcemergeModel.indicesForcemerge1Query,
    response: { 200: ForcemergeModel.indicesForcemerge1Response200 },
    detail: {
      tags: [],
      description: 'Performs the force merge operation on one or more indexes.',
      operationId: 'indices.forcemerge.1',
    },
  })
