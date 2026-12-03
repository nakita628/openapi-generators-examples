import { initTRPC, TRPCError } from '@trpc/server'
import { CreateWorkflowRequestSchema, CreateWorkflowResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateWorkflowRouter = t.router({
  postXAmzTargetAWSGlueCreateWorkflow: t.procedure
    .input(CreateWorkflowRequestSchema)
    .output(CreateWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
