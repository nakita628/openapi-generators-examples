import { initTRPC, TRPCError } from '@trpc/server'
import { DescribePipelineRequestSchema, DescribePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribePipelineRouter = t.router({
  postXAmzTargetSageMakerDescribePipeline: t.procedure
    .input(DescribePipelineRequestSchema)
    .output(DescribePipelineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
