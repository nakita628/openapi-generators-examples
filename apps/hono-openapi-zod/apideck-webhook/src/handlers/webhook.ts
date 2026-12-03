import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: z
          .object({
            consumer_id: z
              .string()
              .nullable()
              .meta({ examples: ['test_user_id'] })
              .exactOptional(),
            entity_type: z
              .string()
              .nullable()
              .meta({ examples: ['Connection'] })
              .exactOptional(),
            event_type: z
              .string()
              .nullable()
              .meta({ examples: ['vault.connection.callable'] })
              .exactOptional(),
            exclude_apis: z
              .string()
              .nullable()
              .meta({ examples: ['vault,proxy'] })
              .exactOptional(),
            service: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z.object({ id: z.string().exactOptional() }).nullable(),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-apideck-app-id': z.string() })),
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
    validator('param', z.object({ id: z.string(), serviceId: z.string() })),
    validator('query', z.object({ e: z.string().exactOptional() })),
    validator('json', z.xor([ResolveWebhookEventRequestSchema, ResolveWebhookEventsRequestSchema])),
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
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-apideck-app-id': z.string() })),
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
    validator('header', z.object({ 'x-apideck-app-id': z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'x-apideck-app-id': z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'x-apideck-app-id': z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'x-apideck-app-id': z.string() })),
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
    validator('param', z.object({ id: z.string(), serviceId: z.string() })),
    validator('json', z.xor([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema])),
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
    validator('param', z.object({ id: z.string(), serviceId: z.string() })),
    validator(
      'query',
      z.object({ l_id: z.string().exactOptional(), e: z.string().exactOptional() }),
    ),
    validator('json', z.xor([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
