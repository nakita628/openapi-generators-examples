import { initTRPC, TRPCError } from '@trpc/server'
import { ActivatePipelineInputSchema, ActivatePipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineActivatePipelineRouter = t.router({
  postXAmzTargetDataPipelineActivatePipeline: t.procedure
    .input(ActivatePipelineInputSchema)
    .output(ActivatePipelineOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
