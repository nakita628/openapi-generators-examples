import { Elysia, t } from 'elysia'
import {
  CreateBatchRequestSchema,
  CreateBatchResponseSchema,
  DeserializedJsonSchema,
  ErrorSchema,
  EventRequestSchema,
  EventResponseSchema,
  StreamBatchItemsResponseSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    CreateBatchRequest: CreateBatchRequestSchema,
    CreateBatchResponse: CreateBatchResponseSchema,
    DeserializedJson: DeserializedJsonSchema,
    Error: ErrorSchema,
    EventRequest: EventRequestSchema,
    EventResponse: EventResponseSchema,
    StreamBatchItemsResponse: StreamBatchItemsResponseSchema,
  })
  .post('/api/v1/events', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventRequest',
    response: { 200: 'EventResponse', 400: t.Void(), 401: t.Void(), 422: 'Error' },
    detail: {
      tags: ['Events'],
      summary: 'Create an event',
      description: 'Send an event to Trigger.dev to trigger job runs through eventTrigger()',
      operationId: 'sendEvent',
    },
  })
  .post('/api/v3/batches', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateBatchRequest',
    response: {
      202: 'CreateBatchResponse',
      400: 'Error',
      401: t.Void(),
      422: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Batches'],
      summary: 'Create a batch (Phase 1)',
      description:
        'Phase 1 of 2-phase batch API. Creates a batch record and optionally blocks the parent run for batchTriggerAndWait.\nAfter creating a batch, stream items via POST /api/v3/batches/{batchId}/items.\n',
      operationId: 'createBatch',
    },
  })
  .post('/api/v3/batches/:batchId/items', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.streamBatchItemsParams,
    response: {
      200: 'StreamBatchItemsResponse',
      400: 'Error',
      401: 'Error',
      415: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Batches'],
      summary: 'Stream batch items (Phase 2)',
      description:
        'Phase 2 of 2-phase batch API. Accepts an NDJSON stream of batch items and enqueues them.\nEach line in the body should be a valid BatchItemNDJSON object.\nThe stream is processed with backpressure - items are enqueued as they arrive.\nThe batch is sealed when the stream completes successfully.\n',
      operationId: 'streamBatchItems',
    },
  })
