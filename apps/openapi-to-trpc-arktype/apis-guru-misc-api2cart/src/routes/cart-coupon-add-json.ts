import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CartCouponAddSchema } from '../components'

const t = initTRPC.create()

export const cartCouponAddJsonRouter = t.router({
  postCartCouponAddJson: t.procedure
    .input(CartCouponAddSchema)
    .output(
      type({
        'result?': type({ 'coupon_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
