import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteModelQualityJobDefinitionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelQualityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDeleteModelQualityJobDefinition: t.procedure
    .input(DeleteModelQualityJobDefinitionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
