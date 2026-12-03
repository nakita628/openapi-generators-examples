import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListProvisionedProductPlansInputSchema,
  ListProvisionedProductPlansOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlansRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlans: t.procedure
    .input(ListProvisionedProductPlansInputSchema)
    .output(ListProvisionedProductPlansOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
