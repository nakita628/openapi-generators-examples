import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAssociationRequestSchema, DeleteAssociationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteAssociationRouter = t.router({
  postXAmzTargetSageMakerDeleteAssociation: t.procedure
    .input(DeleteAssociationRequestSchema)
    .output(DeleteAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
