import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateWorkflowRequestSchema, UpdateWorkflowResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateWorkflowRouter = t.router({
  postXAmzTargetAWSGlueUpdateWorkflow: t.procedure
    .input(UpdateWorkflowRequestSchema)
    .output(UpdateWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
