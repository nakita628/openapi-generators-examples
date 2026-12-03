import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeFirewallRequestSchema, DescribeFirewallResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeFirewallRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeFirewall: t.procedure
    .input(DescribeFirewallRequestSchema)
    .output(DescribeFirewallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
