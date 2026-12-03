import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListFirewallDomainListsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallDomainListsRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallDomainLists: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListFirewallDomainListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
