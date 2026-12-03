import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteProductInputSchema, DeleteProductOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeleteProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeleteProduct: t.procedure
    .input(DeleteProductInputSchema)
    .output(DeleteProductOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
