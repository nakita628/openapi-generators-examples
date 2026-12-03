import { initTRPC, TRPCError } from '@trpc/server'
import {
  RetryPipelineExecutionRequestSchema,
  RetryPipelineExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerRetryPipelineExecutionRouter = t.router({
  postXAmzTargetSageMakerRetryPipelineExecution: t.procedure
    .input(RetryPipelineExecutionRequestSchema)
    .output(RetryPipelineExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
