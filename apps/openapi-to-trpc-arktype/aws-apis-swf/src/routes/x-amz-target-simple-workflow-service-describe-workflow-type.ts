import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeWorkflowTypeInputSchema, WorkflowTypeDetailSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDescribeWorkflowType: t.procedure
    .input(DescribeWorkflowTypeInputSchema)
    .output(WorkflowTypeDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
