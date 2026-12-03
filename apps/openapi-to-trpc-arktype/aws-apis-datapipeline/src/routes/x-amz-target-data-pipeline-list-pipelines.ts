import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPipelinesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineListPipelinesRouter = t.router({
  postXAmzTargetDataPipelineListPipelines: t.procedure
    .input(type({ 'marker?': 'string' }))
    .output(ListPipelinesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
