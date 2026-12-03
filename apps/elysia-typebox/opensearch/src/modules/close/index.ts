import { Elysia } from 'elysia'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonErrorCauseSchema,
  CommonIndexNameSchema,
  CommonShardFailureSchema,
  CommonStringOrStringArraySchema,
  IndicesCloseCloseIndexResultSchema,
  IndicesCloseCloseShardResultSchema,
} from '../../components/schemas'
import { CloseModel } from './model'

export const close = new Elysia()
  .model({
    CommonAcknowledgedResponseBase: CommonAcknowledgedResponseBaseSchema,
    CommonErrorCause: CommonErrorCauseSchema,
    CommonIndexName: CommonIndexNameSchema,
    CommonShardFailure: CommonShardFailureSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    IndicesCloseCloseIndexResult: IndicesCloseCloseIndexResultSchema,
    IndicesCloseCloseShardResult: IndicesCloseCloseShardResultSchema,
  })
  .post('/:alias/_close', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CloseModel.indicesClose0Params,
    query: CloseModel.indicesClose0Query,
    response: { 200: CloseModel.indicesClose0Response200 },
    detail: { tags: [], description: 'Closes an index.', operationId: 'indices.close.0' },
  })
