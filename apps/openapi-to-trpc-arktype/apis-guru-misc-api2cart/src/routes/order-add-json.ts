import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrderAddSchema } from '../components'

const t = initTRPC.create()

export const orderAddJsonRouter = t.router({
  postOrderAddJson: t.procedure
    .input(OrderAddSchema)
    .output(
      type({
        'result?': type({ 'order_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
