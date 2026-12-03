import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const orderCountJsonRouter = t.router({
  getOrderCountJson: t.procedure
    .input(
      type({
        'customer_id?': 'string',
        'customer_email?': 'string',
        'order_status?': 'string',
        'order_status_ids?': 'string[]',
        'created_to?': 'string',
        'created_from?': 'string',
        'modified_to?': 'string',
        'modified_from?': 'string',
        'store_id?': 'string',
        'ids?': 'string',
        'order_ids?': 'string',
        'ebay_order_status?': 'string',
        'financial_status?': 'string',
        'fulfillment_status?': 'string',
        'shipping_method?': 'string',
        'delivery_method?': 'string',
        'ship_node_type?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'orders_count?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
