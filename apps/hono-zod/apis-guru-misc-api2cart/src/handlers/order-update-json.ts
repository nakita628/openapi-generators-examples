import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const orderUpdateJsonHandler = new Hono().put(
  '/order.update.json',
  sValidator(
    'query',
    z.object({
      order_id: z.string(),
      store_id: z.string().exactOptional(),
      order_status: z.string().exactOptional(),
      comment: z.string().exactOptional(),
      admin_comment: z.string().exactOptional(),
      admin_private_comment: z.string().exactOptional(),
      date_modified: z.string().exactOptional(),
      date_finished: z.string().exactOptional(),
      financial_status: z.string().exactOptional(),
      fulfillment_status: z.string().exactOptional(),
      order_payment_method: z.string().exactOptional(),
      send_notifications: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
