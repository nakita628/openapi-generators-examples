import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateLocalGatewayRouteRouter = t.router({
  getActionCreateLocalGatewayRoute: t.procedure
    .input(
      type({
        'DestinationCidrBlock?': 'string',
        LocalGatewayRouteTableId: 'string',
        'LocalGatewayVirtualInterfaceGroupId?': 'string',
        'DryRun?': 'boolean',
        'NetworkInterfaceId?': 'string',
        'DestinationPrefixListId?': 'string',
        Action: "'CreateLocalGatewayRoute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLocalGatewayRoute: t.procedure
    .input(type({ Action: "'CreateLocalGatewayRoute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
