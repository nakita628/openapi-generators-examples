import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StandalonePaymentCancelRequestSchema } from '../components'

export const cancelsHandler = new Hono().post(
  '/cancels',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(StandalonePaymentCancelRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
