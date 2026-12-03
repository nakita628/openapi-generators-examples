import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateRouteRouter = t.router({
  getActionCreateRoute: t.procedure
    .input(
      type({
        'DestinationCidrBlock?': 'string',
        'DestinationIpv6CidrBlock?': 'string',
        'DestinationPrefixListId?': 'string',
        'DryRun?': 'boolean',
        'VpcEndpointId?': 'string',
        'EgressOnlyInternetGatewayId?': 'string',
        'GatewayId?': 'string',
        'InstanceId?': 'string',
        'NatGatewayId?': 'string',
        'TransitGatewayId?': 'string',
        'LocalGatewayId?': 'string',
        'CarrierGatewayId?': 'string',
        'NetworkInterfaceId?': 'string',
        RouteTableId: 'string',
        'VpcPeeringConnectionId?': 'string',
        'CoreNetworkArn?': 'string',
        Action: "'CreateRoute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateRoute: t.procedure
    .input(type({ Action: "'CreateRoute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
