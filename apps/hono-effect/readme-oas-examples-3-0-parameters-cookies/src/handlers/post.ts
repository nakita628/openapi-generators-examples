import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const postHandler = new Hono().post(
  '/post',
  sValidator(
    'cookie',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        foo: Schema.optionalKey(Schema.String),
        bar: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
