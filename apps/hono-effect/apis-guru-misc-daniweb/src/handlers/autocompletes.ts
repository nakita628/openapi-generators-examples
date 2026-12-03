import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const autocompletesHandler = new Hono().get(
  '/autocompletes',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
