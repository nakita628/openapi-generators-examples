import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const latestJsonHandler = new Hono().get(
  '/latest.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        order: Schema.optionalKey(Schema.String),
        ascending: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
