import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRuleGroupRequestSchema, DeleteRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteRuleGroupRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteRuleGroup: t.procedure
    .input(DeleteRuleGroupRequestSchema)
    .output(DeleteRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
