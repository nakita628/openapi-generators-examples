import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v1Handler = new Hono().get(
  '/v1/validation/single',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        email: Schema.String,
        key: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
