import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchema,
  EventRequestSchema,
  EventResponseSchema,
  CreateBatchRequestSchema,
  CreateBatchResponseSchema,
  StreamBatchItemsResponseSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/v1/events',
    describeRoute({
      operationId: 'sendEvent',
      externalDocs: {
        description: 'Find more info here',
        url: 'https://trigger.dev/docs/api/events/send-event',
      },
      tags: ['Events'],
      summary: 'Create an event',
      description: 'Send an event to Trigger.dev to trigger job runs through eventTrigger()',
      responses: {
        '200': {
          description: 'Event successfully sent',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '401': { description: 'Unauthorized - API key is missing or invalid' },
        '422': {
          description: 'Invalid request body',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/batches',
    describeRoute({
      operationId: 'createBatch',
      externalDocs: {
        description: 'Find more info here',
        url: 'https://trigger.dev/docs/triggering',
      },
      tags: ['Batches'],
      summary: 'Create a batch (Phase 1)',
      description:
        'Phase 1 of 2-phase batch API. Creates a batch record and optionally blocks the parent run for batchTriggerAndWait.\nAfter creating a batch, stream items via POST /api/v3/batches/{batchId}/items.\n',
      responses: {
        '202': {
          description: 'Batch successfully created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateBatchResponseSchema)),
            },
          },
          headers: {
            'x-trigger-jwt-claims': {
              description: 'JWT claims for the batch',
              schema: { type: 'string' },
            },
            'x-trigger-jwt': {
              description: 'JWT token for browser clients',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          description: 'Invalid request (e.g., runCount <= 0 or exceeds maximum)',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': { description: 'Unauthorized - API key is missing or invalid' },
        '422': {
          description: 'Validation error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '429': {
          description: 'Rate limit exceeded',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Maximum number of requests allowed',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Number of requests remaining',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Unix timestamp when the rate limit resets',
              schema: { type: 'integer' },
            },
            'Retry-After': {
              description: 'Seconds to wait before retrying',
              schema: { type: 'integer' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateBatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/batches/:batchId/items',
    describeRoute({
      operationId: 'streamBatchItems',
      externalDocs: {
        description: 'Find more info here',
        url: 'https://trigger.dev/docs/triggering',
      },
      tags: ['Batches'],
      summary: 'Stream batch items (Phase 2)',
      description:
        'Phase 2 of 2-phase batch API. Accepts an NDJSON stream of batch items and enqueues them.\nEach line in the body should be a valid BatchItemNDJSON object.\nThe stream is processed with backpressure - items are enqueued as they arrive.\nThe batch is sealed when the stream completes successfully.\n',
      responses: {
        '200': {
          description: 'Items successfully processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StreamBatchItemsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request (e.g., invalid JSON, item exceeds maximum size)',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized - API key is missing or invalid',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '415': {
          description:
            'Unsupported Media Type - Content-Type must be application/x-ndjson or application/ndjson',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description: 'Validation error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ batchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
