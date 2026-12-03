import { Elysia } from 'elysia'
import {
  CommonErrorCauseSchema,
  CommonIndexNameSchema,
  CommonInlineGetDictUserDefinedSchema,
  CommonRoutingSchema,
  CommonSequenceNumberSchema,
  CommonShardFailureSchema,
  CommonShardInfoSchema,
  CommonStringOrStringArraySchema,
  CommonVersionNumberSchema,
  CommonUintSchema,
  CoreBulkBulkResponseSchema,
  CoreBulkItemSchema,
  CoreBulkResponseItemSchema,
} from '../../components/schemas'
import { BulkModel } from './model'

export const bulk = new Elysia()
  .model({
    CommonErrorCause: CommonErrorCauseSchema,
    CommonIndexName: CommonIndexNameSchema,
    CommonInlineGetDictUserDefined: CommonInlineGetDictUserDefinedSchema,
    CommonRouting: CommonRoutingSchema,
    CommonSequenceNumber: CommonSequenceNumberSchema,
    CommonShardFailure: CommonShardFailureSchema,
    CommonShardInfo: CommonShardInfoSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonVersionNumber: CommonVersionNumberSchema,
    CommonUint: CommonUintSchema,
    CoreBulkBulkResponse: CoreBulkBulkResponseSchema,
    CoreBulkItem: CoreBulkItemSchema,
    CoreBulkResponseItem: CoreBulkResponseItemSchema,
  })
  .put('/_bulk', ({ query }) => { throw new Error('Not implemented') }, {
    query: BulkModel.bulk1Query,
    response: { 200: 'CoreBulkBulkResponse' },
    detail: {
      tags: [],
      description: 'Allows to perform multiple index/update/delete operations in a single request.',
      operationId: 'bulk.1',
    },
  })
  .post('/_bulk', ({ query }) => { throw new Error('Not implemented') }, {
    query: BulkModel.bulk0Query,
    response: { 200: 'CoreBulkBulkResponse' },
    detail: {
      tags: [],
      description: 'Allows to perform multiple index/update/delete operations in a single request.',
      operationId: 'bulk.0',
    },
  })
  .put('/_bulk/stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: BulkModel.bulkStream1Query,
    response: { 200: 'CoreBulkBulkResponse' },
    detail: {
      tags: [],
      description:
        'Allows to perform multiple index/update/delete operations using request response streaming.',
      operationId: 'bulk_stream.1',
    },
  })
  .post('/_bulk/stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: BulkModel.bulkStream0Query,
    response: { 200: 'CoreBulkBulkResponse' },
    detail: {
      tags: [],
      description:
        'Allows to perform multiple index/update/delete operations using request response streaming.',
      operationId: 'bulk_stream.0',
    },
  })
  .put('/:alias/_bulk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BulkModel.bulk3Params,
    query: BulkModel.bulk3Query,
    response: { 200: 'CoreBulkBulkResponse' },
    detail: {
      tags: [],
      description: 'Allows to perform multiple index/update/delete operations in a single request.',
      operationId: 'bulk.3',
    },
  })
  .post('/:alias/_bulk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BulkModel.bulk2Params,
    query: BulkModel.bulk2Query,
    response: { 200: 'CoreBulkBulkResponse' },
    detail: {
      tags: [],
      description: 'Allows to perform multiple index/update/delete operations in a single request.',
      operationId: 'bulk.2',
    },
  })
  .put('/:alias/_bulk/stream', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BulkModel.bulkStream3Params,
    query: BulkModel.bulkStream3Query,
    response: { 200: 'CoreBulkBulkResponse' },
    detail: {
      tags: [],
      description:
        'Allows to perform multiple index/update/delete operations using request response streaming.',
      operationId: 'bulk_stream.3',
    },
  })
  .post('/:alias/_bulk/stream', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BulkModel.bulkStream2Params,
    query: BulkModel.bulkStream2Query,
    response: { 200: 'CoreBulkBulkResponse' },
    detail: {
      tags: [],
      description:
        'Allows to perform multiple index/update/delete operations using request response streaming.',
      operationId: 'bulk_stream.2',
    },
  })
