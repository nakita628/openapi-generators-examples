import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'filter?': type({
          'consumer_id?': 'string | null',
          'entity_type?': 'string | null',
          'event_type?': 'string | null',
          'exclude_apis?': 'string | null',
          'service?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(type({ 'id?': 'string' })).or('null'),
          ),
        }),
      }),
    ),
    validator('header', type({ 'x-apideck-app-id': 'string' })),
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
    validator('param', type({ id: 'string', serviceId: 'string' })),
    validator('query', type({ 'e?': 'string' })),
    validator('json', type(ResolveWebhookEventRequestSchema).or(ResolveWebhookEventsRequestSchema)),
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
      type({
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
      }),
    ),
    validator('header', type({ 'x-apideck-app-id': 'string' })),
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
    validator('header', type({ 'x-apideck-app-id': 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'x-apideck-app-id': 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'x-apideck-app-id': 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'x-apideck-app-id': 'string' })),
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
    validator('param', type({ id: 'string', serviceId: 'string' })),
    validator('json', type(ExecuteWebhookEventRequestSchema).or(ExecuteWebhookEventsRequestSchema)),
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
    validator('param', type({ id: 'string', serviceId: 'string' })),
    validator('query', type({ 'l_id?': 'string', 'e?': 'string' })),
    validator('json', type(ExecuteWebhookEventRequestSchema).or(ExecuteWebhookEventsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
