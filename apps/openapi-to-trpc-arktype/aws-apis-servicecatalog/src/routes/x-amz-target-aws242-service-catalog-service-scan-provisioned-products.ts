import { initTRPC, TRPCError } from '@trpc/server'
import {
  ScanProvisionedProductsInputSchema,
  ScanProvisionedProductsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceScanProvisionedProductsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProducts: t.procedure
    .input(ScanProvisionedProductsInputSchema)
    .output(ScanProvisionedProductsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
