import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const statementsHandler = new Hono().get(
  '/statements',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.optionalKey(Schema.String),
        container: Schema.optionalKey(Schema.String),
        fromDate: Schema.optionalKey(Schema.String),
        isLatest: Schema.optionalKey(Schema.String),
        status: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
