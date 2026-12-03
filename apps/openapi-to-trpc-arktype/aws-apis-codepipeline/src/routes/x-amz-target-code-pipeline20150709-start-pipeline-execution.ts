import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartPipelineExecutionInputSchema,
  StartPipelineExecutionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709StartPipelineExecutionRouter = t.router({
  postXAmzTargetCodePipeline20150709StartPipelineExecution: t.procedure
    .input(StartPipelineExecutionInputSchema)
    .output(StartPipelineExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
