import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  EventResendSchema,
  PatchRequestSchema,
  SimulateEventSchema,
  VerifyWebhookSignatureSchema,
  WebhookSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/notifications/webhooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          anchor_type: Schema.Literals(['APPLICATION', 'ACCOUNT']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('APPLICATION')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/webhooks',
    sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/notifications/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/notifications/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks/:webhook_id/event-types',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/notifications/webhooks-lookup', (c) => { throw new Error('Not implemented') })
  .post('/v1/notifications/webhooks-lookup', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_lookup_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_lookup_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/verify-webhook-signature',
    sValidator('json', Schema.toStandardSchemaV1(VerifyWebhookSignatureSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/notifications/webhooks-event-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/notifications/webhooks-events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          transaction_id: Schema.optionalKey(Schema.String),
          event_type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks-events/:event_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/webhooks-events/:event_id/resend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EventResendSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/simulate-event',
    sValidator('json', Schema.toStandardSchemaV1(SimulateEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
