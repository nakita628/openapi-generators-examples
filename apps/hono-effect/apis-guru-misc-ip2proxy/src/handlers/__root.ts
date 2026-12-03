import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        package: Schema.optionalKey(Schema.String),
        ip: Schema.String,
        format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        key: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
