import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrdersOrdersOrderIDName: t.procedure
    .input(type({ orderID: 'string', name: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
