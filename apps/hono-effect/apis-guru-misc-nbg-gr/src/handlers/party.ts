import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const partyHandler = new Hono().get(
  '/party',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-fapi-auth-date': Schema.optionalKey(Schema.String),
        'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
        'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
        'x-customer-user-agent': Schema.optionalKey(Schema.String),
        'sandbox-id': Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
