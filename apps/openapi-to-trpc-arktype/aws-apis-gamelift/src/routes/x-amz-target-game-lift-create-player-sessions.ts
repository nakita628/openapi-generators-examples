import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePlayerSessionsInputSchema, CreatePlayerSessionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreatePlayerSessionsRouter = t.router({
  postXAmzTargetGameLiftCreatePlayerSessions: t.procedure
    .input(CreatePlayerSessionsInputSchema)
    .output(CreatePlayerSessionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
