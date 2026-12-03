import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRuleGroupRequestSchema, DeleteRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DeleteRuleGroupRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DeleteRuleGroup: t.procedure
    .input(DeleteRuleGroupRequestSchema)
    .output(DeleteRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
