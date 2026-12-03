import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteGameServerGroupInputSchema, DeleteGameServerGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteGameServerGroupRouter = t.router({
  postXAmzTargetGameLiftDeleteGameServerGroup: t.procedure
    .input(DeleteGameServerGroupInputSchema)
    .output(DeleteGameServerGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
