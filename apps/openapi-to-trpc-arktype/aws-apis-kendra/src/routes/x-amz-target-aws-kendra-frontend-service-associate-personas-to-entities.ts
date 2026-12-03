import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociatePersonasToEntitiesRequestSchema,
  AssociatePersonasToEntitiesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntitiesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntities: t.procedure
    .input(AssociatePersonasToEntitiesRequestSchema)
    .output(AssociatePersonasToEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
