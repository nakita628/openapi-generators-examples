import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateFirewallDomainListRequestSchema,
  CreateFirewallDomainListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverCreateFirewallDomainListRouter = t.router({
  postXAmzTargetRoute53ResolverCreateFirewallDomainList: t.procedure
    .input(CreateFirewallDomainListRequestSchema)
    .output(CreateFirewallDomainListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
