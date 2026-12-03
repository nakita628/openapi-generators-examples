import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDataRepositoryAssociationRequestSchema,
  UpdateDataRepositoryAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301UpdateDataRepositoryAssociationRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateDataRepositoryAssociation: t.procedure
    .input(UpdateDataRepositoryAssociationRequestSchema)
    .output(UpdateDataRepositoryAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
