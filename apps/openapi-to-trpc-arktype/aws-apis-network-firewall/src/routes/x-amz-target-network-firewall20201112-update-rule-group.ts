import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRuleGroupRequestSchema, UpdateRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateRuleGroupRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateRuleGroup: t.procedure
    .input(UpdateRuleGroupRequestSchema)
    .output(UpdateRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
