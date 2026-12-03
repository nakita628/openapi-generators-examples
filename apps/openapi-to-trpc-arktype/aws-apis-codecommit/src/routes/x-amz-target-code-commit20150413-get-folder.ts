import { initTRPC, TRPCError } from '@trpc/server'
import { GetFolderInputSchema, GetFolderOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetFolderRouter = t.router({
  postXAmzTargetCodeCommit20150413GetFolder: t.procedure
    .input(GetFolderInputSchema)
    .output(GetFolderOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
