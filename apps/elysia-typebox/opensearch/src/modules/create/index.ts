import { Elysia } from 'elysia'
import {
  CommonErrorCauseSchema,
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonResultSchema,
  CommonSequenceNumberSchema,
  CommonShardSearchFailureSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  CommonTypeSchema,
  CommonVersionNumberSchema,
  CommonWriteResponseBaseSchema,
  CommonUintSchema,
} from '../../components/schemas'
import { CreateModel } from './model'

export const create = new Elysia()
  .model({
    CommonErrorCause: CommonErrorCauseSchema,
    CommonId: CommonIdSchema,
    CommonIndexName: CommonIndexNameSchema,
    CommonResult: CommonResultSchema,
    CommonSequenceNumber: CommonSequenceNumberSchema,
    CommonShardSearchFailure: CommonShardSearchFailureSchema,
    CommonShardStatistics: CommonShardStatisticsSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonType: CommonTypeSchema,
    CommonVersionNumber: CommonVersionNumberSchema,
    CommonWriteResponseBase: CommonWriteResponseBaseSchema,
    CommonUint: CommonUintSchema,
  })
  .put('/:alias/_create/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CreateModel.create1Params,
    query: CreateModel.create1Query,
    body: CreateModel.create1Body,
    response: { 201: 'CommonWriteResponseBase' },
    detail: {
      tags: [],
      description:
        'Creates a new document in the index.\n\nReturns a 409 response when a document with a same ID already exists in the index.',
      operationId: 'create.1',
    },
  })
  .post('/:alias/_create/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CreateModel.create0Params,
    query: CreateModel.create0Query,
    body: CreateModel.create0Body,
    response: { 201: 'CommonWriteResponseBase' },
    detail: {
      tags: [],
      description:
        'Creates a new document in the index.\n\nReturns a 409 response when a document with a same ID already exists in the index.',
      operationId: 'create.0',
    },
  })
