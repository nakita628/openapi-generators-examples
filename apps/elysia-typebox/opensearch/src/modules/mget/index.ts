import { Elysia } from 'elysia'
import {
  CommonErrorCauseSchema,
  CommonFieldSchema,
  CommonFieldsSchema,
  CommonIdSchema,
  CommonIdsSchema,
  CommonIndexNameSchema,
  CommonRoutingSchema,
  CommonSequenceNumberSchema,
  CommonStringOrStringArraySchema,
  CommonTDocumentSchema,
  CommonTypeSchema,
  CommonVersionNumberSchema,
  CommonVersionTypeSchema,
  CoreGetGetResultSchema,
  CoreGetGetResultBaseSchema,
  CoreMgetMultiGetErrorSchema,
  CoreMgetOperationSchema,
  CoreMgetResponseItemSchema,
  CoreSearchSourceConfigSchema,
  CoreSearchSourceFilterSchema,
} from '../../components/schemas'
import { MgetModel } from './model'

export const mget = new Elysia()
  .model({
    CommonErrorCause: CommonErrorCauseSchema,
    CommonField: CommonFieldSchema,
    CommonFields: CommonFieldsSchema,
    CommonId: CommonIdSchema,
    CommonIds: CommonIdsSchema,
    CommonIndexName: CommonIndexNameSchema,
    CommonRouting: CommonRoutingSchema,
    CommonSequenceNumber: CommonSequenceNumberSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonTDocument: CommonTDocumentSchema,
    CommonType: CommonTypeSchema,
    CommonVersionNumber: CommonVersionNumberSchema,
    CommonVersionType: CommonVersionTypeSchema,
    CoreGetGetResult: CoreGetGetResultSchema,
    CoreGetGetResultBase: CoreGetGetResultBaseSchema,
    CoreMgetMultiGetError: CoreMgetMultiGetErrorSchema,
    CoreMgetOperation: CoreMgetOperationSchema,
    CoreMgetResponseItem: CoreMgetResponseItemSchema,
    CoreSearchSourceConfig: CoreSearchSourceConfigSchema,
    CoreSearchSourceFilter: CoreSearchSourceFilterSchema,
  })
  .get('/_mget', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MgetModel.mget0Query,
    body: MgetModel.mget0Body,
    response: { 200: MgetModel.mget0Response200 },
    detail: {
      tags: [],
      description: 'Allows to get multiple documents in one request.',
      operationId: 'mget.0',
    },
  })
  .post('/_mget', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MgetModel.mget1Query,
    body: MgetModel.mget1Body,
    response: { 200: MgetModel.mget1Response200 },
    detail: {
      tags: [],
      description: 'Allows to get multiple documents in one request.',
      operationId: 'mget.1',
    },
  })
  .get('/:alias/_mget', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MgetModel.mget2Params,
    query: MgetModel.mget2Query,
    body: MgetModel.mget2Body,
    response: { 200: MgetModel.mget2Response200 },
    detail: {
      tags: [],
      description: 'Allows to get multiple documents in one request.',
      operationId: 'mget.2',
    },
  })
  .post('/:alias/_mget', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MgetModel.mget3Params,
    query: MgetModel.mget3Query,
    body: MgetModel.mget3Body,
    response: { 200: MgetModel.mget3Response200 },
    detail: {
      tags: [],
      description: 'Allows to get multiple documents in one request.',
      operationId: 'mget.3',
    },
  })
