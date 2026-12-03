import { initTRPC, TRPCError } from '@trpc/server'
import { GetWorkflowRunRequestSchema, GetWorkflowRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetWorkflowRunRouter = t.router({
  postXAmzTargetAWSGlueGetWorkflowRun: t.procedure
    .input(GetWorkflowRunRequestSchema)
    .output(GetWorkflowRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
