import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteExternalModelRequestSchema, DeleteExternalModelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteExternalModelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteExternalModel: t.procedure
    .input(DeleteExternalModelRequestSchema)
    .output(DeleteExternalModelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
