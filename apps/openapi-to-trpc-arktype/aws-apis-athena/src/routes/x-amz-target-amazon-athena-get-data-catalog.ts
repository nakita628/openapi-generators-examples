import { initTRPC, TRPCError } from '@trpc/server'
import { GetDataCatalogInputSchema, GetDataCatalogOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetDataCatalogRouter = t.router({
  postXAmzTargetAmazonAthenaGetDataCatalog: t.procedure
    .input(GetDataCatalogInputSchema)
    .output(GetDataCatalogOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
