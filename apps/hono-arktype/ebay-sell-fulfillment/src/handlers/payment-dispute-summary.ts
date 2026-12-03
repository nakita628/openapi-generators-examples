import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const paymentDisputeSummaryHandler = new Hono().get(
  '/payment_dispute_summary',
  sValidator(
    'query',
    type({
      'order_id?': 'string',
      'buyer_username?': 'string',
      'open_date_from?': 'string',
      'open_date_to?': 'string',
      'payment_dispute_status?': 'string',
      'limit?': 'string',
      'offset?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
