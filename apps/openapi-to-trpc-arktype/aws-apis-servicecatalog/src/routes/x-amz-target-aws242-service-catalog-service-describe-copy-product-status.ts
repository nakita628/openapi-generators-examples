import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeCopyProductStatusInputSchema,
  DescribeCopyProductStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatusRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatus: t.procedure
    .input(DescribeCopyProductStatusInputSchema)
    .output(DescribeCopyProductStatusOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
