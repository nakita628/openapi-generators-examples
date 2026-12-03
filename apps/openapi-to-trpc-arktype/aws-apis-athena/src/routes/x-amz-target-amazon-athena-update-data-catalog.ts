import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDataCatalogInputSchema, UpdateDataCatalogOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdateDataCatalogRouter = t.router({
  postXAmzTargetAmazonAthenaUpdateDataCatalog: t.procedure
    .input(UpdateDataCatalogInputSchema)
    .output(UpdateDataCatalogOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
