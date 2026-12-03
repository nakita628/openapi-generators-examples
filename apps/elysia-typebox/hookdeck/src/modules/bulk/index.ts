import { Elysia } from 'elysia'
import {
  APIErrorResponseSchema,
  AttemptErrorCodesSchema,
  BatchOperationSchema,
  BatchOperationPaginatedResultSchema,
  EventStatusSchema,
  OperatorsSchema,
  OrderByDirectionSchema,
  RequestRejectionCauseSchema,
  SeekPaginationSchema,
} from '../../components/schemas'
import { BulkModel } from './model'

export const bulk = new Elysia()
  .model({
    APIErrorResponse: APIErrorResponseSchema,
    AttemptErrorCodes: AttemptErrorCodesSchema,
    BatchOperation: BatchOperationSchema,
    BatchOperationPaginatedResult: BatchOperationPaginatedResultSchema,
    EventStatus: EventStatusSchema,
    Operators: OperatorsSchema,
    OrderByDirection: OrderByDirectionSchema,
    RequestRejectionCause: RequestRejectionCauseSchema,
    SeekPagination: SeekPaginationSchema,
  })
  .get('/bulk/events/retry', ({ query }) => { throw new Error('Not implemented') }, {
    query: BulkModel.getEventBulkRetriesQuery,
    response: {
      200: 'BatchOperationPaginatedResult',
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Bulk retry events'],
      summary: 'Get events bulk retries',
      operationId: 'getEventBulkRetries',
    },
  })
  .post('/bulk/events/retry', ({ body }) => { throw new Error('Not implemented') }, {
    body: BulkModel.createEventBulkRetryBody,
    response: { 200: 'BatchOperation', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: {
      tags: ['Bulk retry events'],
      summary: 'Create an events bulk retry',
      operationId: 'createEventBulkRetry',
    },
  })
  .get('/bulk/events/retry/plan', ({ query }) => { throw new Error('Not implemented') }, {
    query: BulkModel.generateEventBulkRetryPlanQuery,
    response: {
      200: BulkModel.generateEventBulkRetryPlanResponse200,
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Bulk retry events'],
      summary: 'Generate an events bulk retry plan',
      operationId: 'generateEventBulkRetryPlan',
    },
  })
  .get('/bulk/events/retry/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BulkModel.getEventBulkRetryParams,
    response: { 200: 'BatchOperation', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Bulk retry events'],
      summary: 'Get an events bulk retry',
      operationId: 'getEventBulkRetry',
    },
  })
  .post('/bulk/events/retry/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: BulkModel.cancelEventBulkRetryParams,
    response: { 200: 'BatchOperation', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Bulk retry events'],
      summary: 'Cancel an events bulk retry',
      operationId: 'cancelEventBulkRetry',
    },
  })
  .get('/bulk/ignored-events/retry', ({ query }) => { throw new Error('Not implemented') }, {
    query: BulkModel.getIgnoredEventBulkRetriesQuery,
    response: {
      200: 'BatchOperationPaginatedResult',
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Bulk retry ignored events'],
      summary: 'Get ignored events bulk retries',
      operationId: 'getIgnoredEventBulkRetries',
    },
  })
  .post('/bulk/ignored-events/retry', ({ body }) => { throw new Error('Not implemented') }, {
    body: BulkModel.createIgnoredEventBulkRetryBody,
    response: { 200: 'BatchOperation', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: {
      tags: ['Bulk retry ignored events'],
      summary: 'Create an ignored events bulk retry',
      operationId: 'createIgnoredEventBulkRetry',
    },
  })
  .get('/bulk/ignored-events/retry/plan', ({ query }) => { throw new Error('Not implemented') }, {
    query: BulkModel.generateIgnoredEventBulkRetryPlanQuery,
    response: {
      200: BulkModel.generateIgnoredEventBulkRetryPlanResponse200,
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Bulk retry ignored events'],
      summary: 'Generate an ignored events bulk retry plan',
      operationId: 'generateIgnoredEventBulkRetryPlan',
    },
  })
  .get('/bulk/ignored-events/retry/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BulkModel.getIgnoredEventBulkRetryParams,
    response: { 200: 'BatchOperation', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Bulk retry ignored events'],
      summary: 'Get an ignored events bulk retry',
      operationId: 'getIgnoredEventBulkRetry',
    },
  })
  .post('/bulk/ignored-events/retry/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: BulkModel.cancelIgnoredEventBulkRetryParams,
    response: { 200: 'BatchOperation', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Bulk retry ignored events'],
      summary: 'Cancel an ignored events bulk retry',
      operationId: 'cancelIgnoredEventBulkRetry',
    },
  })
  .get('/bulk/requests/retry', ({ query }) => { throw new Error('Not implemented') }, {
    query: BulkModel.getRequestBulkRetriesQuery,
    response: {
      200: 'BatchOperationPaginatedResult',
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Bulk retry requests'],
      summary: 'Get request bulk retries',
      operationId: 'getRequestBulkRetries',
    },
  })
  .post('/bulk/requests/retry', ({ body }) => { throw new Error('Not implemented') }, {
    body: BulkModel.createRequestBulkRetryBody,
    response: { 200: 'BatchOperation', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: {
      tags: ['Bulk retry requests'],
      summary: 'Create a requests bulk retry',
      operationId: 'createRequestBulkRetry',
    },
  })
  .get('/bulk/requests/retry/plan', ({ query }) => { throw new Error('Not implemented') }, {
    query: BulkModel.generateRequestBulkRetryPlanQuery,
    response: {
      200: BulkModel.generateRequestBulkRetryPlanResponse200,
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Bulk retry requests'],
      summary: 'Generate a requests bulk retry plan',
      operationId: 'generateRequestBulkRetryPlan',
    },
  })
  .get('/bulk/requests/retry/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BulkModel.getRequestBulkRetryParams,
    response: { 200: 'BatchOperation', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Bulk retry requests'],
      summary: 'Get a requests bulk retry',
      operationId: 'getRequestBulkRetry',
    },
  })
  .post('/bulk/requests/retry/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: BulkModel.cancelRequestBulkRetryParams,
    response: { 200: 'BatchOperation', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Bulk retry requests'],
      summary: 'Cancel a requests bulk retry',
      operationId: 'cancelRequestBulkRetry',
    },
  })
