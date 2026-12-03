import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const rateLimitHandler = new Hono().get(
  '/rate_limit/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_context: Schema.optionalKey(Schema.String),
        api_name: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
