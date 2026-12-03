import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const orderCountJsonHandler = new Hono().get(
  '/order.count.json',
  sValidator(
    'query',
    v.partial(
      v.object({
        customer_id: v.string(),
        customer_email: v.string(),
        order_status: v.string(),
        order_status_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        created_to: v.string(),
        created_from: v.string(),
        modified_to: v.string(),
        modified_from: v.string(),
        store_id: v.string(),
        ids: v.string(),
        order_ids: v.string(),
        ebay_order_status: v.string(),
        financial_status: v.string(),
        fulfillment_status: v.string(),
        shipping_method: v.string(),
        delivery_method: v.string(),
        ship_node_type: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
