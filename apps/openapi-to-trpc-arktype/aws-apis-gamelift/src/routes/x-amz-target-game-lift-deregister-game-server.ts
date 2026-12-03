import { initTRPC, TRPCError } from '@trpc/server'
import { DeregisterGameServerInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeregisterGameServerRouter = t.router({
  postXAmzTargetGameLiftDeregisterGameServer: t.procedure
    .input(DeregisterGameServerInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
