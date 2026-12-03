import { initTRPC, TRPCError } from '@trpc/server'
import { OverridePullRequestApprovalRulesInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesRouter = t.router({
  postXAmzTargetCodeCommit20150413OverridePullRequestApprovalRules: t.procedure
    .input(OverridePullRequestApprovalRulesInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
