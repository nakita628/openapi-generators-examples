import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CheckoutForwardRequestSchema } from '../components'

export const forwardHandler = new Hono().post(
  '/forward',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CheckoutForwardRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
