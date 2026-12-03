import { initTRPC, TRPCError } from '@trpc/server'
import { CreateGameServerGroupInputSchema, CreateGameServerGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateGameServerGroupRouter = t.router({
  postXAmzTargetGameLiftCreateGameServerGroup: t.procedure
    .input(CreateGameServerGroupInputSchema)
    .output(CreateGameServerGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
