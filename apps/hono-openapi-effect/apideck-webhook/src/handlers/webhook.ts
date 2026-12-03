import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          filter: Schema.optionalKey(
            Schema.Struct({
              consumer_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['test_user_id'] }),
              ),
              entity_type: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Connection'] }),
              ),
              event_type: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['vault.connection.callable'],
                }),
              ),
              exclude_apis: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['vault,proxy'] }),
              ),
              service: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
                  ),
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, serviceId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ e: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([ResolveWebhookEventRequestSchema, ResolveWebhookEventsRequestSchema]),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateWebhookRequestSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateWebhookRequestSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, serviceId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, serviceId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          l_id: Schema.optionalKey(Schema.String),
          e: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
