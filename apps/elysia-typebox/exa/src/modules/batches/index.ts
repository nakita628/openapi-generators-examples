import { Elysia } from 'elysia'
import {
  BatchSchema,
  BatchListSchema,
  BatchRequestCountsSchema,
  BatchRequestItemSchema,
  BatchStatusSchema,
  CreateBatchRequestSchema,
  DeletedBatchSchema,
  ErrorResponseSchema,
  JsonValueSchema,
} from '../../components/schemas'
import { BatchesModel } from './model'

export const batches = new Elysia()
  .model({
    Batch: BatchSchema,
    BatchList: BatchListSchema,
    BatchRequestCounts: BatchRequestCountsSchema,
    BatchRequestItem: BatchRequestItemSchema,
    BatchStatus: BatchStatusSchema,
    CreateBatchRequest: CreateBatchRequestSchema,
    DeletedBatch: DeletedBatchSchema,
    ErrorResponse: ErrorResponseSchema,
    JsonValue: JsonValueSchema,
  })
  .get('/batches', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BatchesModel.listBatchesQuery,
    headers: BatchesModel.listBatchesHeaders,
    response: {
      200: 'BatchList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Batches'],
      summary: 'List batches',
      description: 'List batches for your team, ordered from newest to oldest.',
      operationId: 'listBatches',
    },
  })
  .post('/batches', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BatchesModel.createBatchHeaders,
    body: 'CreateBatchRequest',
    response: {
      200: 'Batch',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Batches'],
      summary: 'Create a batch',
      description:
        'Create a batch of requests to run asynchronously. Each request is dispatched to its target route and results are made available for download when the batch completes.',
      operationId: 'createBatch',
    },
  })
  .get('/batches/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BatchesModel.getBatchParams,
    headers: BatchesModel.getBatchHeaders,
    response: {
      200: 'Batch',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Batches'],
      summary: 'Get a batch',
      description: 'Retrieve a single batch by ID.',
      operationId: 'getBatch',
    },
  })
  .delete('/batches/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BatchesModel.deleteBatchParams,
    headers: BatchesModel.deleteBatchHeaders,
    response: {
      200: 'DeletedBatch',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Batches'],
      summary: 'Delete a batch',
      description: 'Soft-delete a batch in a terminal status.',
      operationId: 'deleteBatch',
    },
  })
  .post('/batches/:id/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BatchesModel.cancelBatchParams,
    headers: BatchesModel.cancelBatchHeaders,
    response: {
      200: 'Batch',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Batches'],
      summary: 'Cancel a batch',
      description:
        'Request cancellation of a batch. The batch stops scheduling new requests and drains in-flight work before settling to `cancelled`. Cancelling a batch that is already `cancelling` or `cancelled` is idempotent and returns the batch unchanged. A batch that has already reached a terminal status (`completed` or `expired`) cannot be cancelled and the request fails with a 409.',
      operationId: 'cancelBatch',
    },
  })
