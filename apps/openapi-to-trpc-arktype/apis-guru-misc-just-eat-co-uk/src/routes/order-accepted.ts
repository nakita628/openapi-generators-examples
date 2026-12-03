import { initTRPC, TRPCError } from '@trpc/server'
import { OrderAcceptedSchema } from '../components'

const t = initTRPC.create()

export const orderAcceptedRouter = t.router({
  postOrderAccepted: t.procedure.input(OrderAcceptedSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
