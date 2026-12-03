import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const basicHandler = new Hono().get(
  '/basic/:format',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        number: Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/)),
        country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
