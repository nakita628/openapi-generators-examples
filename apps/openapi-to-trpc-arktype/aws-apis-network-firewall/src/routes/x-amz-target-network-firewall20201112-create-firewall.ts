import { initTRPC, TRPCError } from '@trpc/server'
import { CreateFirewallRequestSchema, CreateFirewallResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112CreateFirewallRouter = t.router({
  postXAmzTargetNetworkFirewall20201112CreateFirewall: t.procedure
    .input(CreateFirewallRequestSchema)
    .output(CreateFirewallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
