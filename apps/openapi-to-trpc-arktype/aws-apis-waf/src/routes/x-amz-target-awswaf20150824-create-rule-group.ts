import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRuleGroupRequestSchema, CreateRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateRuleGroup: t.procedure
    .input(CreateRuleGroupRequestSchema)
    .output(CreateRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
