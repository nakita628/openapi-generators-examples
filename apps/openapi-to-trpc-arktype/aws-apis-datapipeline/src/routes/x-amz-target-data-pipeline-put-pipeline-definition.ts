import { initTRPC, TRPCError } from '@trpc/server'
import { PutPipelineDefinitionInputSchema, PutPipelineDefinitionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelinePutPipelineDefinitionRouter = t.router({
  postXAmzTargetDataPipelinePutPipelineDefinition: t.procedure
    .input(PutPipelineDefinitionInputSchema)
    .output(PutPipelineDefinitionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
