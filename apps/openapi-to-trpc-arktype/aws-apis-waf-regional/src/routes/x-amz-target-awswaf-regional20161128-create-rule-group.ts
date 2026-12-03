import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRuleGroupRequestSchema, CreateRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateRuleGroupRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateRuleGroup: t.procedure
    .input(CreateRuleGroupRequestSchema)
    .output(CreateRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
