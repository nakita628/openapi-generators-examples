import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartPipelineExecutionRequestSchema,
  StartPipelineExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStartPipelineExecutionRouter = t.router({
  postXAmzTargetSageMakerStartPipelineExecution: t.procedure
    .input(StartPipelineExecutionRequestSchema)
    .output(StartPipelineExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
