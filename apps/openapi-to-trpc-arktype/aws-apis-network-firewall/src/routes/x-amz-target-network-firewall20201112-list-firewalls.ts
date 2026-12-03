import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListFirewallsResponseSchema, VpcIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListFirewallsRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListFirewalls: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'VpcIds?': type(VpcIdsSchema).and(
          type('unknown').describe(
            'The unique identifiers of the VPCs that you want Network Firewall to retrieve the firewalls for. Leave this blank to retrieve all firewalls that you have defined.',
          ),
        ),
      }),
    )
    .output(ListFirewallsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
