import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateFirewallDeleteProtectionRequestSchema,
  UpdateFirewallDeleteProtectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtection: t.procedure
    .input(UpdateFirewallDeleteProtectionRequestSchema)
    .output(UpdateFirewallDeleteProtectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
