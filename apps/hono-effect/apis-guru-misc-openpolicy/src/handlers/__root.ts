import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { QueryInputSchemaSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(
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
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(QueryInputSchemaSchema)),
  (c) => { throw new Error('Not implemented') },
)
