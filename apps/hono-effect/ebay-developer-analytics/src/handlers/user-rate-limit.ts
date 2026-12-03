import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const userRateLimitHandler = new Hono().get(
  '/user_rate_limit/',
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
