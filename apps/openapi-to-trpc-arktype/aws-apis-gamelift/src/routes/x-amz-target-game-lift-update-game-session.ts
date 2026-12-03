import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateGameSessionInputSchema, UpdateGameSessionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateGameSessionRouter = t.router({
  postXAmzTargetGameLiftUpdateGameSession: t.procedure
    .input(UpdateGameSessionInputSchema)
    .output(UpdateGameSessionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
