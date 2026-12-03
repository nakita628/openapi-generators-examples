import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteFirewallDomainListRequestSchema,
  DeleteFirewallDomainListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDeleteFirewallDomainListRouter = t.router({
  postXAmzTargetRoute53ResolverDeleteFirewallDomainList: t.procedure
    .input(DeleteFirewallDomainListRequestSchema)
    .output(DeleteFirewallDomainListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
