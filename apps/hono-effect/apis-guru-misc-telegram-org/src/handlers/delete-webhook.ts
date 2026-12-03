import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const deleteWebhookHandler = new Hono().post(
  '/deleteWebhook',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        drop_pending_updates: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Pass *True* to drop all pending updates' }),
        ),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        drop_pending_updates: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Pass *True* to drop all pending updates' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
