import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { EnumOptionSchema } from '../components'

export const enumOptionsHandler = new Hono().put(
  '/enum_options/:enum_option_gid',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ enum_option_gid: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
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
            Schema.decodeTo(Schema.Array(Schema.Literals(['color', 'enabled', 'name']))),
          ),
        ),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EnumOptionSchema) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
