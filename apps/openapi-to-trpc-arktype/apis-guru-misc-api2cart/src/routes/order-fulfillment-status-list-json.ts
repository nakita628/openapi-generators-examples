import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const orderFulfillmentStatusListJsonRouter = t.router({
  getOrderFulfillmentStatusListJson: t.procedure
    .output(
      type({
        'result?': type({
          'order_fulfillment_statuses?': type(type({ 'id?': 'string', 'name?': 'string' })).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
