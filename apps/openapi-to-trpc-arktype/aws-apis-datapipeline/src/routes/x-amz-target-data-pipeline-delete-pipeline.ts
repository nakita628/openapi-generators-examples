import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePipelineInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineDeletePipelineRouter = t.router({
  postXAmzTargetDataPipelineDeletePipeline: t.procedure
    .input(DeletePipelineInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
