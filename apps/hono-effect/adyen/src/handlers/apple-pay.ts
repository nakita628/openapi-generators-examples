import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ApplePaySessionRequestSchema } from '../components'

export const applePayHandler = new Hono().post(
  '/applePay/sessions',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ApplePaySessionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
