import { initTRPC, TRPCError } from '@trpc/server'
import { AddCacheInputSchema, AddCacheOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AddCacheRouter = t.router({
  postXAmzTargetStorageGateway20130630AddCache: t.procedure
    .input(AddCacheInputSchema)
    .output(AddCacheOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
