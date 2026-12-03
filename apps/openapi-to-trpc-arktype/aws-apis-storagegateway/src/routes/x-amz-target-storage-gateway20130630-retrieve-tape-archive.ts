import { initTRPC, TRPCError } from '@trpc/server'
import { RetrieveTapeArchiveInputSchema, RetrieveTapeArchiveOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630RetrieveTapeArchiveRouter = t.router({
  postXAmzTargetStorageGateway20130630RetrieveTapeArchive: t.procedure
    .input(RetrieveTapeArchiveInputSchema)
    .output(RetrieveTapeArchiveOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
