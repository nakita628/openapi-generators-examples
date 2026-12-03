import { initTRPC, TRPCError } from '@trpc/server'
import { StopPipelineExecutionInputSchema, StopPipelineExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709StopPipelineExecutionRouter = t.router({
  postXAmzTargetCodePipeline20150709StopPipelineExecution: t.procedure
    .input(StopPipelineExecutionInputSchema)
    .output(StopPipelineExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
