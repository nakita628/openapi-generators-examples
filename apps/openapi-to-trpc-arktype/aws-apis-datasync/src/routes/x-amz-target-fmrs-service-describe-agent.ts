import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAgentRequestSchema, DescribeAgentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeAgentRouter = t.router({
  postXAmzTargetFmrsServiceDescribeAgent: t.procedure
    .input(DescribeAgentRequestSchema)
    .output(DescribeAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
