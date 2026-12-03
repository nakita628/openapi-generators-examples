import { initTRPC, TRPCError } from '@trpc/server'
import { CreateProductInputSchema, CreateProductOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreateProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreateProduct: t.procedure
    .input(CreateProductInputSchema)
    .output(CreateProductOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
