import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartCouponConditionAddJsonRouter = t.router({
  postCartCouponConditionAddJson: t.procedure
    .input(
      type({
        'store_id?': 'string',
        coupon_id: 'string',
        'target?': 'string',
        entity: "'order' | 'order_shipping_address' | 'product' | 'customer'",
        key: "'total' | 'subtotal' | 'shipping_total' | 'total_quantity' | 'total_weight' | 'country' | 'product_id' | 'variant_id' | 'category_id' | 'customer_id' | 'item_price' | 'item_total_price' | 'item_quantity'",
        operator: "'==' | '<' | '<=' | '>' | '>=' | 'ONE_OF'",
        value: 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'status?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
