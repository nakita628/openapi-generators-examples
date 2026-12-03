import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiTestHandler = new Hono().get(
  '/api.test',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        error: Schema.optionalKey(Schema.String),
        foo: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
