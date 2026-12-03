import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeConstraintInputSchema, DescribeConstraintOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeConstraintRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeConstraint: t.procedure
    .input(DescribeConstraintInputSchema)
    .output(DescribeConstraintOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
