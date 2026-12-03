import { initTRPC, TRPCError } from '@trpc/server'
import {
  ImportAsProvisionedProductInputSchema,
  ImportAsProvisionedProductOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProduct: t.procedure
    .input(ImportAsProvisionedProductInputSchema)
    .output(ImportAsProvisionedProductOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
