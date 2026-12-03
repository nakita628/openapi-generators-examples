import { initTRPC, TRPCError } from '@trpc/server'
import {
  TerminateProvisionedProductInputSchema,
  TerminateProvisionedProductOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProduct: t.procedure
    .input(TerminateProvisionedProductInputSchema)
    .output(TerminateProvisionedProductOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
