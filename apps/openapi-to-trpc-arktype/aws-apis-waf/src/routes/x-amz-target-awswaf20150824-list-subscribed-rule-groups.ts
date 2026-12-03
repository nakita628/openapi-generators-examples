import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListSubscribedRuleGroupsRequestSchema,
  ListSubscribedRuleGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListSubscribedRuleGroupsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListSubscribedRuleGroups: t.procedure
    .input(ListSubscribedRuleGroupsRequestSchema)
    .output(ListSubscribedRuleGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
