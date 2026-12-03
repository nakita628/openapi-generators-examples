import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const autocompleteSuggestionsHandler = new Hono().get(
  '/autocomplete_suggestions',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.optionalKey(Schema.String),
        locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
