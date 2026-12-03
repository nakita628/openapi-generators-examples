import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateServiceActionInputSchema, UpdateServiceActionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateServiceActionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdateServiceAction: t.procedure
    .input(UpdateServiceActionInputSchema)
    .output(UpdateServiceActionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
