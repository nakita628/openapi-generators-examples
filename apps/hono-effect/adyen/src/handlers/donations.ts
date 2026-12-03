import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DonationPaymentRequestSchema } from '../components'

export const donationsHandler = new Hono().post(
  '/donations',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DonationPaymentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
