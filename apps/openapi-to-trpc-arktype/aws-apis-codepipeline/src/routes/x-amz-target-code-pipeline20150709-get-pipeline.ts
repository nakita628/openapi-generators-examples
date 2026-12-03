import { initTRPC, TRPCError } from '@trpc/server'
import { GetPipelineInputSchema, GetPipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709GetPipelineRouter = t.router({
  postXAmzTargetCodePipeline20150709GetPipeline: t.procedure
    .input(GetPipelineInputSchema)
    .output(GetPipelineOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
