import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const anyOfWithTypeHandler = new Hono().post(
  '/any-of-with-type',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ event: Schema.optionalKey(Schema.Union([Schema.String, Schema.String])) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
