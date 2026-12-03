import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDataRepositoryAssociationRequestSchema,
  CreateDataRepositoryAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryAssociationRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryAssociation: t.procedure
    .input(CreateDataRepositoryAssociationRequestSchema)
    .output(CreateDataRepositoryAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
