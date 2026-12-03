import { Elysia, t } from 'elysia'
import {
  CommonErrorCauseSchema,
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonResultSchema,
  CommonSequenceNumberSchema,
  CommonShardSearchFailureSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  CommonTDocumentSchema,
  CommonTypeSchema,
  CommonVersionNumberSchema,
  CommonWriteResponseBaseSchema,
  CommonUintSchema,
  CoreGetGetResultSchema,
  CoreGetGetResultBaseSchema,
} from '../../components/schemas'
import { DocModel } from './model'

export const doc = new Elysia()
  .model({
    CommonErrorCause: CommonErrorCauseSchema,
    CommonId: CommonIdSchema,
    CommonIndexName: CommonIndexNameSchema,
    CommonResult: CommonResultSchema,
    CommonSequenceNumber: CommonSequenceNumberSchema,
    CommonShardSearchFailure: CommonShardSearchFailureSchema,
    CommonShardStatistics: CommonShardStatisticsSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonTDocument: CommonTDocumentSchema,
    CommonType: CommonTypeSchema,
    CommonVersionNumber: CommonVersionNumberSchema,
    CommonWriteResponseBase: CommonWriteResponseBaseSchema,
    CommonUint: CommonUintSchema,
    CoreGetGetResult: CoreGetGetResultSchema,
    CoreGetGetResultBase: CoreGetGetResultBaseSchema,
  })
  .post('/:alias/_doc', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DocModel.index0Params,
    query: DocModel.index0Query,
    body: DocModel.index0Body,
    response: { 200: 'CommonWriteResponseBase', 201: 'CommonWriteResponseBase' },
    detail: {
      tags: [],
      description: 'Creates or updates a document in an index.',
      operationId: 'index.0',
    },
  })
  .get('/:alias/_doc/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DocModel.get0Params,
    query: DocModel.get0Query,
    response: { 200: DocModel.get0Response200, 404: 'CoreGetGetResult' },
    detail: { tags: [], description: 'Returns a document.', operationId: 'get.0' },
  })
  .put('/:alias/_doc/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DocModel.index2Params,
    query: DocModel.index2Query,
    body: DocModel.index2Body,
    response: { 200: 'CommonWriteResponseBase', 201: 'CommonWriteResponseBase' },
    detail: {
      tags: [],
      description: 'Creates or updates a document in an index.',
      operationId: 'index.2',
    },
  })
  .post('/:alias/_doc/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DocModel.index1Params,
    query: DocModel.index1Query,
    body: DocModel.index1Body,
    response: { 200: 'CommonWriteResponseBase', 201: 'CommonWriteResponseBase' },
    detail: {
      tags: [],
      description: 'Creates or updates a document in an index.',
      operationId: 'index.1',
    },
  })
  .delete('/:alias/_doc/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DocModel.delete0Params,
    query: DocModel.delete0Query,
    response: { 200: 'CommonWriteResponseBase', 404: 'CommonWriteResponseBase' },
    detail: {
      tags: [],
      description: 'Removes a document from the index.',
      operationId: 'delete.0',
    },
  })
  .head('/:alias/_doc/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DocModel.exists0Params,
    query: DocModel.exists0Query,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about whether a document exists in an index.',
      operationId: 'exists.0',
    },
  })
