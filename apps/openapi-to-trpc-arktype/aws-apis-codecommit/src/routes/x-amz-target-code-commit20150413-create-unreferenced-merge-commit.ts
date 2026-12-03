import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateUnreferencedMergeCommitInputSchema,
  CreateUnreferencedMergeCommitOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitRouter = t.router({
  postXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommit: t.procedure
    .input(CreateUnreferencedMergeCommitInputSchema)
    .output(CreateUnreferencedMergeCommitOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
