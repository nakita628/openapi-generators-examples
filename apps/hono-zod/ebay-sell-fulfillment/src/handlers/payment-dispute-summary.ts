import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const paymentDisputeSummaryHandler = new Hono().get(
  '/payment_dispute_summary',
  sValidator(
    'query',
    z.object({
      order_id: z.string().exactOptional(),
      buyer_username: z.string().exactOptional(),
      open_date_from: z.string().exactOptional(),
      open_date_to: z.string().exactOptional(),
      payment_dispute_status: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
