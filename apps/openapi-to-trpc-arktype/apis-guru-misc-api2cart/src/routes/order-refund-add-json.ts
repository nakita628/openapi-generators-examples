import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrderRefundAddSchema } from '../components'

const t = initTRPC.create()

export const orderRefundAddJsonRouter = t.router({
  postOrderRefundAddJson: t.procedure
    .input(OrderRefundAddSchema)
    .output(
      type({
        'result?': type({ 'refund_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
