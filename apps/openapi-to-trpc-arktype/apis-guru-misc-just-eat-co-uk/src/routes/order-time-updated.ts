import { initTRPC, TRPCError } from '@trpc/server'
import { OrderTimeUpdatedSchema } from '../components'

const t = initTRPC.create()

export const orderTimeUpdatedRouter = t.router({
  postOrderTimeUpdated: t.procedure.input(OrderTimeUpdatedSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
