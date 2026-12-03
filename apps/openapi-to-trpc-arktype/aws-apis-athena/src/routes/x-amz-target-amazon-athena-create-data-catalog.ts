import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDataCatalogInputSchema, CreateDataCatalogOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreateDataCatalogRouter = t.router({
  postXAmzTargetAmazonAthenaCreateDataCatalog: t.procedure
    .input(CreateDataCatalogInputSchema)
    .output(CreateDataCatalogOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
