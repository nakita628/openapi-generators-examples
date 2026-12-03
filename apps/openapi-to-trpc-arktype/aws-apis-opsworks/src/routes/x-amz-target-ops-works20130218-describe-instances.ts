import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeInstancesRequestSchema, DescribeInstancesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeInstancesRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeInstances: t.procedure
    .input(DescribeInstancesRequestSchema)
    .output(DescribeInstancesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
