import { initTRPC, TRPCError } from '@trpc/server'
import { ListRuleGroupsRequestSchema, ListRuleGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListRuleGroupsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListRuleGroups: t.procedure
    .input(ListRuleGroupsRequestSchema)
    .output(ListRuleGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
