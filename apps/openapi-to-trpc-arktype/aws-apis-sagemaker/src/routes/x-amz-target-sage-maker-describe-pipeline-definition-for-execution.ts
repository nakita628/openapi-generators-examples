import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribePipelineDefinitionForExecutionRequestSchema,
  DescribePipelineDefinitionForExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribePipelineDefinitionForExecutionRouter = t.router({
  postXAmzTargetSageMakerDescribePipelineDefinitionForExecution: t.procedure
    .input(DescribePipelineDefinitionForExecutionRequestSchema)
    .output(DescribePipelineDefinitionForExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
