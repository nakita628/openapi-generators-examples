import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetPullRequestOverrideStateInputSchema,
  GetPullRequestOverrideStateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetPullRequestOverrideStateRouter = t.router({
  postXAmzTargetCodeCommit20150413GetPullRequestOverrideState: t.procedure
    .input(GetPullRequestOverrideStateInputSchema)
    .output(GetPullRequestOverrideStateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
