import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListOfOrdersSchema, OrderSchema } from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrders: t.procedure
    .input(
      type({
        'orderStatus?': "'Active' | 'Cancelled' | 'Completed'",
        'offset?': 'string',
        'limit?': 'string',
      }),
    )
    .output(ListOfOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersOrderId: t.procedure
    .input(type({ orderId: 'string.uuid' }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
