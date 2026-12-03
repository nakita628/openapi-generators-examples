import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListFirewallDomainsResponseSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallDomainsRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallDomains: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        FirewallDomainListId: type(ResourceIdSchema).and(
          type('unknown').describe(
            'The ID of the domain list whose domains you want to retrieve. ',
          ),
        ),
      }),
    )
    .output(ListFirewallDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
