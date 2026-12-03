import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartCouponDeleteJsonRouter = t.router({
  deleteCartCouponDeleteJson: t.procedure
    .input(type({ id: 'string', 'store_id?': 'string' }))
    .output(
      type({
        'result?': type({ 'deleted?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
