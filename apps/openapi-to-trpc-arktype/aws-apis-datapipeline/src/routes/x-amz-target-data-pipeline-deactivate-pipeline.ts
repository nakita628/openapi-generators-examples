import { initTRPC, TRPCError } from '@trpc/server'
import { DeactivatePipelineInputSchema, DeactivatePipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineDeactivatePipelineRouter = t.router({
  postXAmzTargetDataPipelineDeactivatePipeline: t.procedure
    .input(DeactivatePipelineInputSchema)
    .output(DeactivatePipelineOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
