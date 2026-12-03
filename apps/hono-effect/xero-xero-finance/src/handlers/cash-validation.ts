import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cashValidationHandler = new Hono().get(
  '/CashValidation',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        balanceDate: Schema.optionalKey(Schema.String),
        asAtSystemDate: Schema.optionalKey(Schema.String),
        beginDate: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
