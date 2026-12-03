import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const analyticsHandler = new Hono().get(
  '/analytics',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        start: Schema.optionalKey(Schema.String),
        end: Schema.optionalKey(Schema.String),
        label: Schema.optionalKey(Schema.String),
        subaccounts: Schema.optionalKey(Schema.String),
        group_by: Schema.optionalKey(Schema.Literals(['date', 'label', 'subaccount', 'country'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
