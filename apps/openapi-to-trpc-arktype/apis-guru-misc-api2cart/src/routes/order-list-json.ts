import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseOrderListSchema } from '../components'

const t = initTRPC.create()

export const orderListJsonRouter = t.router({
  getOrderListJson: t.procedure
    .input(
      type({
        'customer_id?': 'string',
        'customer_email?': 'string',
        'phone?': 'string',
        'order_status?': 'string',
        'order_status_ids?': 'string[]',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'page_cursor?': 'string',
        'sort_by?': 'string',
        'sort_direction?': 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
        'created_to?': 'string',
        'created_from?': 'string',
        'modified_to?': 'string',
        'modified_from?': 'string',
        'store_id?': 'string',
        'ids?': 'string',
        'order_ids?': 'string',
        'ebay_order_status?': 'string',
        'basket_id?': 'string',
        'financial_status?': 'string',
        'fulfillment_status?': 'string',
        'shipping_method?': 'string',
        'skip_order_ids?': 'string',
        'since_id?': 'number.integer',
        'is_deleted?': 'boolean',
        'shipping_country_iso3?': 'string',
        'enable_cache?': 'boolean',
        'delivery_method?': 'string',
        'ship_node_type?': 'string',
        'currency_id?': 'string',
      }),
    )
    .output(ModelResponseOrderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
