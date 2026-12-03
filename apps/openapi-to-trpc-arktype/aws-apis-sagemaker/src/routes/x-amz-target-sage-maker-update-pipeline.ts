import { initTRPC, TRPCError } from '@trpc/server'
import { UpdatePipelineRequestSchema, UpdatePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdatePipelineRouter = t.router({
  postXAmzTargetSageMakerUpdatePipeline: t.procedure
    .input(UpdatePipelineRequestSchema)
    .output(UpdatePipelineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
