import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const networksHandler = new Hono().get(
  '/networks',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'trakt-api-version': Schema.optionalKey(Schema.String),
        'trakt-api-key': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
