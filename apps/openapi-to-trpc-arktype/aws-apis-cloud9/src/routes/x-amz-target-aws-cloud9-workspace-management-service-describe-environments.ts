import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeEnvironmentsRequestSchema, DescribeEnvironmentsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsRouter = t.router({
  postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironments: t.procedure
    .input(DescribeEnvironmentsRequestSchema)
    .output(DescribeEnvironmentsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
