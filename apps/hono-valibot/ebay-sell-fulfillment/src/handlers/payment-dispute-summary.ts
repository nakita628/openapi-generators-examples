import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const paymentDisputeSummaryHandler = new Hono().get(
  '/payment_dispute_summary',
  sValidator(
    'query',
    v.partial(
      v.object({
        order_id: v.string(),
        buyer_username: v.string(),
        open_date_from: v.string(),
        open_date_to: v.string(),
        payment_dispute_status: v.string(),
        limit: v.string(),
        offset: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
