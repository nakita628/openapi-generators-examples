import { initTRPC, TRPCError } from '@trpc/server'
import { GetRuleGroupRequestSchema, GetRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20150824GetRuleGroup: t.procedure
    .input(GetRuleGroupRequestSchema)
    .output(GetRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
