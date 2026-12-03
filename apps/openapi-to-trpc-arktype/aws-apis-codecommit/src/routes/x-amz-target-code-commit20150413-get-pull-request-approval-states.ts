import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetPullRequestApprovalStatesInputSchema,
  GetPullRequestApprovalStatesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetPullRequestApprovalStatesRouter = t.router({
  postXAmzTargetCodeCommit20150413GetPullRequestApprovalStates: t.procedure
    .input(GetPullRequestApprovalStatesInputSchema)
    .output(GetPullRequestApprovalStatesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
