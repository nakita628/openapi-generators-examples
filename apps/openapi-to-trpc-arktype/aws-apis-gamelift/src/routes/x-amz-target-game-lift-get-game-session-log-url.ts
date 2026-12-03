import { initTRPC, TRPCError } from '@trpc/server'
import { GetGameSessionLogUrlInputSchema, GetGameSessionLogUrlOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftGetGameSessionLogUrlRouter = t.router({
  postXAmzTargetGameLiftGetGameSessionLogUrl: t.procedure
    .input(GetGameSessionLogUrlInputSchema)
    .output(GetGameSessionLogUrlOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
