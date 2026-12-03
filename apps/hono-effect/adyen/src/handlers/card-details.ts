import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CardDetailsRequestSchema } from '../components'

export const cardDetailsHandler = new Hono().post(
  '/cardDetails',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CardDetailsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
