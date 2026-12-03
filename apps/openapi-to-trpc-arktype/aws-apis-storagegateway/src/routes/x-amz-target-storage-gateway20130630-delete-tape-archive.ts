import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTapeArchiveInputSchema, DeleteTapeArchiveOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteTapeArchiveRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteTapeArchive: t.procedure
    .input(DeleteTapeArchiveInputSchema)
    .output(DeleteTapeArchiveOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
