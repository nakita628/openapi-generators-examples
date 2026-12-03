import { initTRPC, TRPCError } from '@trpc/server'
import { GetBranchInputSchema, GetBranchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetBranchRouter = t.router({
  postXAmzTargetCodeCommit20150413GetBranch: t.procedure
    .input(GetBranchInputSchema)
    .output(GetBranchOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
