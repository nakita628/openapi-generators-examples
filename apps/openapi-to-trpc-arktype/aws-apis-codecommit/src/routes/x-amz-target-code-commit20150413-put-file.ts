import { initTRPC, TRPCError } from '@trpc/server'
import { PutFileInputSchema, PutFileOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413PutFileRouter = t.router({
  postXAmzTargetCodeCommit20150413PutFile: t.procedure
    .input(PutFileInputSchema)
    .output(PutFileOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
