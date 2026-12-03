import { initTRPC, TRPCError } from '@trpc/server'
import { RetryStageExecutionInputSchema, RetryStageExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709RetryStageExecutionRouter = t.router({
  postXAmzTargetCodePipeline20150709RetryStageExecution: t.procedure
    .input(RetryStageExecutionInputSchema)
    .output(RetryStageExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
