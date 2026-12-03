import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAgentVersionsRequestSchema,
  DescribeAgentVersionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeAgentVersionsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeAgentVersions: t.procedure
    .input(DescribeAgentVersionsRequestSchema)
    .output(DescribeAgentVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
