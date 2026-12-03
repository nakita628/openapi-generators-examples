import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const eventsHandler = new Hono().get(
  '/events',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        company: Schema.optionalKey(Schema.String),
        site: Schema.optionalKey(Schema.String),
        deal: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.Literals(['all', 'clicks', 'contacts'])),
        nexttoken: Schema.optionalKey(Schema.String),
        queryexecutionid: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
