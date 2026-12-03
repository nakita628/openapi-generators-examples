import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFirewallPolicyRequestSchema,
  DescribeFirewallPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeFirewallPolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeFirewallPolicy: t.procedure
    .input(DescribeFirewallPolicyRequestSchema)
    .output(DescribeFirewallPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
