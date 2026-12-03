import { initTRPC, TRPCError } from '@trpc/server'
import { AddAssociationRequestSchema, AddAssociationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerAddAssociationRouter = t.router({
  postXAmzTargetSageMakerAddAssociation: t.procedure
    .input(AddAssociationRequestSchema)
    .output(AddAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
