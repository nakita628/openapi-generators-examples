import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const paymentDisputeSummaryHandler = new Hono().get(
  '/payment_dispute_summary',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        order_id: Schema.optionalKey(Schema.String),
        buyer_username: Schema.optionalKey(Schema.String),
        open_date_from: Schema.optionalKey(Schema.String),
        open_date_to: Schema.optionalKey(Schema.String),
        payment_dispute_status: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(Schema.String),
        offset: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
