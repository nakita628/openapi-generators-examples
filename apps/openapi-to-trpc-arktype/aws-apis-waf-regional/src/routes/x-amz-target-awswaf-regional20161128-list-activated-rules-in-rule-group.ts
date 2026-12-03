import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListActivatedRulesInRuleGroupRequestSchema,
  ListActivatedRulesInRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListActivatedRulesInRuleGroupRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListActivatedRulesInRuleGroup: t.procedure
    .input(ListActivatedRulesInRuleGroupRequestSchema)
    .output(ListActivatedRulesInRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
