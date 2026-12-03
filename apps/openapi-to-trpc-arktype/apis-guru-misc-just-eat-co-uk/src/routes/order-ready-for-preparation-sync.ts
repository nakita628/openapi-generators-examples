import { initTRPC, TRPCError } from '@trpc/server'
import { OrderReadyForPreparationSchema } from '../components'

const t = initTRPC.create()

export const orderReadyForPreparationSyncRouter = t.router({
  postOrderReadyForPreparationSync: t.procedure
    .input(OrderReadyForPreparationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
