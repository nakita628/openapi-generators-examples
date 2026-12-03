import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const topSearchesHandler = new Hono().get(
  '/top_searches',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ locale: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
