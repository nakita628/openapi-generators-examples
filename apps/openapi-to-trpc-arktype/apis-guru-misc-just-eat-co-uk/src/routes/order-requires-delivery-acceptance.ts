import { initTRPC, TRPCError } from '@trpc/server'
import { ConnectorderListSchema } from '../components'

const t = initTRPC.create()

export const orderRequiresDeliveryAcceptanceRouter = t.router({
  putOrderRequiresDeliveryAcceptance: t.procedure.input(ConnectorderListSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
