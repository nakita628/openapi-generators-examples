import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  GetWebhookResponseSchema,
  ListWebhooksResponseSchema,
  UpdateWebhookRequestSchema,
  UpdateWebhookResponseSchema,
  RotateWebhookSigningSecretResponseSchema,
  DeleteWebhookResponseSchema,
  ListWebhookEventsResponseSchema,
  GetWebhookEventResponseSchema,
  ListWebhookEventAttemptsResponseSchema,
  ReplayWebhookEventResponseSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      operationId: 'webhooks/list',
      tags: ['Webhooks'],
      summary: 'Retrieve a list of webhooks',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListWebhooksResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after?': 'string.uuid',
        'before?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      operationId: 'webhooks/create',
      tags: ['Webhooks'],
      summary: 'Create a new webhook',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(CreateWebhookResponseSchema) } },
        },
      },
    }),
    validator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id',
    describeRoute({
      operationId: 'webhooks/get',
      tags: ['Webhooks'],
      summary: 'Retrieve a single webhook',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GetWebhookResponseSchema) } },
        },
      },
    }),
    validator('param', type({ webhook_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id',
    describeRoute({
      operationId: 'webhooks/remove',
      tags: ['Webhooks'],
      summary: 'Remove an existing webhook',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DeleteWebhookResponseSchema) } },
        },
      },
    }),
    validator('param', type({ webhook_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id',
    describeRoute({
      operationId: 'webhooks/update',
      tags: ['Webhooks'],
      summary: 'Update an existing webhook',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UpdateWebhookResponseSchema) } },
        },
      },
    }),
    validator('param', type({ webhook_id: 'string.uuid' })),
    validator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/signing-secret/rotate',
    describeRoute({
      operationId: 'webhooks/rotate-signing-secret',
      tags: ['Webhooks'],
      summary: 'Rotate a webhook signing secret',
      description:
        'Generates a new signing secret for the webhook and returns it. Payloads delivered after the rotation are signed with the new secret. The previous secret keeps verifying payloads for 24 hours, so both secrets are accepted during that window. A webhook that does not exist or was removed returns a 404 not_found.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(RotateWebhookSigningSecretResponseSchema) },
          },
        },
      },
    }),
    validator('param', type({ webhook_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id/events',
    describeRoute({
      operationId: 'webhooks/list-events',
      tags: ['Webhooks'],
      summary: 'Retrieve a list of webhook events',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListWebhookEventsResponseSchema) } },
        },
      },
    }),
    validator('param', type({ webhook_id: 'string.uuid' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id/events/:event_id',
    describeRoute({
      operationId: 'webhooks/get-event',
      tags: ['Webhooks'],
      summary: 'Retrieve a single webhook event',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GetWebhookEventResponseSchema) } },
        },
      },
    }),
    validator('param', type({ webhook_id: 'string.uuid', event_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/events/:event_id/replay',
    describeRoute({
      operationId: 'webhooks/replay-event',
      tags: ['Webhooks'],
      summary: 'Replay a webhook event',
      description:
        'Queues one more delivery of the event to the webhook. The event must be retrievable through the get event endpoint and the webhook must be enabled; a disabled webhook returns a 422 validation_error. A manual replay does not schedule automatic retries.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ReplayWebhookEventResponseSchema) } },
        },
      },
    }),
    validator('param', type({ webhook_id: 'string.uuid', event_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id/events/:event_id/attempts',
    describeRoute({
      operationId: 'webhooks/list-event-attempts',
      tags: ['Webhooks'],
      summary: 'Retrieve a list of webhook event attempts',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ListWebhookEventAttemptsResponseSchema) },
          },
        },
      },
    }),
    validator('param', type({ webhook_id: 'string.uuid', event_id: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
