import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const orderStatusListJsonRouter = t.router({
  getOrderStatusListJson: t.procedure
    .input(type({ 'store_id?': 'string' }))
    .output(
      type({
        'result?': type({
          'cart_order_statuses?': type(type({ 'id?': 'string', 'name?': 'string' })).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
