import { initTRPC, TRPCError } from '@trpc/server'
import { OBReadStandingOrder6Schema } from '../components'

const t = initTRPC.create()

export const standingOrdersRouter = t.router({
  getStandingOrders: t.procedure.output(OBReadStandingOrder6Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
