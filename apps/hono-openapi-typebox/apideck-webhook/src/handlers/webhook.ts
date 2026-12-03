import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateWebhookRequestSchema,
  ExecuteWebhookEventRequestSchema,
  ExecuteWebhookEventsRequestSchema,
  ResolveWebhookEventRequestSchema,
  ResolveWebhookEventsRequestSchema,
  UpdateWebhookRequestSchema,
  WebhookEventLogsFilterSchema,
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          filter: Type.Optional(WebhookEventLogsFilterSchema),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), serviceId: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ e: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([ResolveWebhookEventRequestSchema, ResolveWebhookEventsRequestSchema]),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
    validator('json', toStandardSchemaV1(CreateWebhookRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateWebhookRequestSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), serviceId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), serviceId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ l_id: Type.Optional(Type.String()), e: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
