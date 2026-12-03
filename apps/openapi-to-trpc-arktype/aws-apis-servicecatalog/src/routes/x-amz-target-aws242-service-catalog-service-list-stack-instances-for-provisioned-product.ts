import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListStackInstancesForProvisionedProductInputSchema,
  ListStackInstancesForProvisionedProductOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProductRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProduct: t.procedure
      .input(ListStackInstancesForProvisionedProductInputSchema)
      .output(ListStackInstancesForProvisionedProductOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
