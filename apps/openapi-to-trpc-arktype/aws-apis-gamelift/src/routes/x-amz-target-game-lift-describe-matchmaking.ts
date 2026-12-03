import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeMatchmakingInputSchema, DescribeMatchmakingOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeMatchmakingRouter = t.router({
  postXAmzTargetGameLiftDescribeMatchmaking: t.procedure
    .input(DescribeMatchmakingInputSchema)
    .output(DescribeMatchmakingOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
