import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeComputeInputSchema, DescribeComputeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeComputeRouter = t.router({
  postXAmzTargetGameLiftDescribeCompute: t.procedure
    .input(DescribeComputeInputSchema)
    .output(DescribeComputeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
