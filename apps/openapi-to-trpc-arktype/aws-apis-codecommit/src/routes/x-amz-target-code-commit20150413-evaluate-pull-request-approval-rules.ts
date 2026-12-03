import { initTRPC, TRPCError } from '@trpc/server'
import {
  EvaluatePullRequestApprovalRulesInputSchema,
  EvaluatePullRequestApprovalRulesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesRouter = t.router({
  postXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRules: t.procedure
    .input(EvaluatePullRequestApprovalRulesInputSchema)
    .output(EvaluatePullRequestApprovalRulesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
