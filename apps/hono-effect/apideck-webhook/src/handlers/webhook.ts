import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateWebhookRequestSchema,
  ExecuteWebhookEventRequestSchema,
  ExecuteWebhookEventsRequestSchema,
  ResolveWebhookEventRequestSchema,
  ResolveWebhookEventsRequestSchema,
  UpdateWebhookRequestSchema,
} from '../components'

export const webhookHandler = new Hono()
  .get(
    '/webhook/logs',
    sValidator(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/w/:id/:serviceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, serviceId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ e: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([ResolveWebhookEventRequestSchema, ResolveWebhookEventsRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook/webhooks',
    sValidator(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook/webhooks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook/webhooks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhook/webhooks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks/:id/execute/:serviceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, serviceId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks/:id/x/:serviceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, serviceId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          l_id: Schema.optionalKey(Schema.String),
          e: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
