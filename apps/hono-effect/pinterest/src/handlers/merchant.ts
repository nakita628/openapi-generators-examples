import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const merchantHandler = new Hono().get(
  '/merchant/:merchant_id/status',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ merchant_id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
