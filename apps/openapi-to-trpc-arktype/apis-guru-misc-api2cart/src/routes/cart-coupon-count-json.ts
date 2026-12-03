import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartCouponCountJsonRouter = t.router({
  getCartCouponCountJson: t.procedure
    .input(
      type({
        'store_id?': 'string',
        'date_start_from?': 'string',
        'date_start_to?': 'string',
        'date_end_from?': 'string',
        'date_end_to?': 'string',
        'avail?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'coupons_count?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
