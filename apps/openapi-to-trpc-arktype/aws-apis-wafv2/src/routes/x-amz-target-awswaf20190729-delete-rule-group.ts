import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRuleGroupRequestSchema, DeleteRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DeleteRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20190729DeleteRuleGroup: t.procedure
    .input(DeleteRuleGroupRequestSchema)
    .output(DeleteRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
