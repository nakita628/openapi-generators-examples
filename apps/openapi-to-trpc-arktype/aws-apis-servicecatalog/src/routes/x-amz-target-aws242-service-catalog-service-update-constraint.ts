import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateConstraintInputSchema, UpdateConstraintOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateConstraintRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdateConstraint: t.procedure
    .input(UpdateConstraintInputSchema)
    .output(UpdateConstraintOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
