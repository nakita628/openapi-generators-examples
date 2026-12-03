import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdatePullRequestStatusInputSchema,
  UpdatePullRequestStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdatePullRequestStatusRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdatePullRequestStatus: t.procedure
    .input(UpdatePullRequestStatusInputSchema)
    .output(UpdatePullRequestStatusOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
