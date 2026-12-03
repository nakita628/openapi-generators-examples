import { initTRPC, TRPCError } from '@trpc/server'
import {
  PostCommentForPullRequestInputSchema,
  PostCommentForPullRequestOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413PostCommentForPullRequestRouter = t.router({
  postXAmzTargetCodeCommit20150413PostCommentForPullRequest: t.procedure
    .input(PostCommentForPullRequestInputSchema)
    .output(PostCommentForPullRequestOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
