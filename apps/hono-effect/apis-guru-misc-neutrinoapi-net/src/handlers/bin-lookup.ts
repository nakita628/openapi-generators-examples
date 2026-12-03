import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const binLookupHandler = new Hono().get(
  '/bin-lookup',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'bin-number': Schema.String,
        'customer-ip': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
