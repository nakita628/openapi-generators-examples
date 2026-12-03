import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateWebhookRequestSchema,
  ExecuteWebhookEventRequestSchema,
  ExecuteWebhookEventsRequestSchema,
  ResolveWebhookEventRequestSchema,
  ResolveWebhookEventsRequestSchema,
  UpdateWebhookRequestSchema,
  BadRequestResponseResponse,
  CreateWebhookResponseResponse,
  DeleteWebhookResponseResponse,
  ExecuteWebhookResponseResponse,
  GetWebhookEventLogsResponseResponse,
  GetWebhookResponseResponse,
  GetWebhooksResponseResponse,
  NotFoundResponseResponse,
  PaymentRequiredResponseResponse,
  ResolveWebhookResponseResponse,
  UnauthorizedResponseResponse,
  UnexpectedErrorResponseResponse,
  UnprocessableResponseResponse,
  UpdateWebhookResponseResponse,
} from '../components'

export const webhookHandler = new Hono()
  .get(
    '/webhook/logs',
    describeRoute({
      description: 'List event logs',
      operationId: 'eventLogsAll',
      responses: {
        '200': GetWebhookEventLogsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List event logs',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        filter: v.optional(
          v.partial(
            v.object({
              consumer_id: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['test_user_id'] }),
              ),
              entity_type: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Connection'] })),
              event_type: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['vault.connection.callable'] }),
              ),
              exclude_apis: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['vault,proxy'] }),
              ),
              service: v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(v.partial(v.object({ id: v.string() }))),
              ),
            }),
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/w/:id/:serviceId',
    describeRoute({
      description: 'Resolve a webhook based on lookup_id and then execute it',
      operationId: 'webhooksResolve',
      responses: {
        '200': ResolveWebhookResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Resolve and Execute a connection webhook',
      tags: ['Webhooks'],
    }),
    validator('param', v.object({ id: v.string(), serviceId: v.string() })),
    validator('query', v.partial(v.object({ e: v.string() }))),
    validator(
      'json',
      v.union([ResolveWebhookEventRequestSchema, ResolveWebhookEventsRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook/webhooks',
    describeRoute({
      description: 'List all webhook subscriptions',
      operationId: 'webhooksAll',
      responses: {
        '200': GetWebhooksResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List webhook subscriptions',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks',
    describeRoute({
      description: 'Create a webhook subscription to receive events',
      operationId: 'webhooksAdd',
      responses: {
        '201': CreateWebhookResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create webhook subscription',
      tags: ['Webhooks'],
    }),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    validator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook/webhooks/:id',
    describeRoute({
      description: 'Get the webhook subscription details',
      operationId: 'webhooksOne',
      responses: {
        '200': GetWebhookResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get webhook subscription',
      tags: ['Webhooks'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook/webhooks/:id',
    describeRoute({
      description: 'Delete a webhook subscription',
      operationId: 'webhooksDelete',
      responses: {
        '200': DeleteWebhookResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete webhook subscription',
      tags: ['Webhooks'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhook/webhooks/:id',
    describeRoute({
      description: 'Update a webhook subscription',
      operationId: 'webhooksUpdate',
      responses: {
        '200': UpdateWebhookResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update webhook subscription',
      tags: ['Webhooks'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'x-apideck-app-id': v.string() })),
    validator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks/:id/execute/:serviceId',
    describeRoute({
      description: 'Execute a webhook',
      operationId: 'webhooksExecute',
      responses: {
        '200': ExecuteWebhookResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Execute a webhook',
      tags: ['Webhooks'],
    }),
    validator('param', v.object({ id: v.string(), serviceId: v.string() })),
    validator(
      'json',
      v.union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks/:id/x/:serviceId',
    describeRoute({
      description: 'Execute a webhook',
      operationId: 'webhooksShortExecute',
      responses: {
        '200': ExecuteWebhookResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Execute a webhook',
      tags: ['Webhooks'],
    }),
    validator('param', v.object({ id: v.string(), serviceId: v.string() })),
    validator('query', v.partial(v.object({ l_id: v.string(), e: v.string() }))),
    validator(
      'json',
      v.union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
