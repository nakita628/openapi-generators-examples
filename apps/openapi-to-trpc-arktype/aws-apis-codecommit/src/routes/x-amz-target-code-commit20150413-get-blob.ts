import { initTRPC, TRPCError } from '@trpc/server'
import { GetBlobInputSchema, GetBlobOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetBlobRouter = t.router({
  postXAmzTargetCodeCommit20150413GetBlob: t.procedure
    .input(GetBlobInputSchema)
    .output(GetBlobOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
