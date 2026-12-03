import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteDataRepositoryAssociationRequestSchema,
  DeleteDataRepositoryAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociationRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociation: t.procedure
    .input(DeleteDataRepositoryAssociationRequestSchema)
    .output(DeleteDataRepositoryAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
