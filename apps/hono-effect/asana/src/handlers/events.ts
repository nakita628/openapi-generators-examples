import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const eventsHandler = new Hono().get(
  '/events',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        resource: Schema.String,
        sync: Schema.optionalKey(Schema.String),
        opt_pretty: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        opt_fields: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'action',
                  'change',
                  'change.action',
                  'change.added_value',
                  'change.field',
                  'change.new_value',
                  'change.removed_value',
                  'created_at',
                  'parent',
                  'parent.name',
                  'resource',
                  'resource.name',
                  'type',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
