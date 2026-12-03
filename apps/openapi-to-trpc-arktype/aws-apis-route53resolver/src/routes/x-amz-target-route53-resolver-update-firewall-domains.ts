import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateFirewallDomainsRequestSchema,
  UpdateFirewallDomainsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateFirewallDomainsRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateFirewallDomains: t.procedure
    .input(UpdateFirewallDomainsRequestSchema)
    .output(UpdateFirewallDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
