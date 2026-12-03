import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListApprovalRuleTemplatesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListApprovalRuleTemplatesRouter = t.router({
  postXAmzTargetCodeCommit20150413ListApprovalRuleTemplates: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListApprovalRuleTemplatesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
