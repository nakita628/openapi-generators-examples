import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionReplaceRouteRouter = t.router({
  getActionReplaceRoute: t.procedure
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
        'LocalTarget?': 'boolean',
        'NatGatewayId?': 'string',
        'TransitGatewayId?': 'string',
        'LocalGatewayId?': 'string',
        'CarrierGatewayId?': 'string',
        'NetworkInterfaceId?': 'string',
        RouteTableId: 'string',
        'VpcPeeringConnectionId?': 'string',
        'CoreNetworkArn?': 'string',
        Action: "'ReplaceRoute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceRoute: t.procedure
    .input(type({ Action: "'ReplaceRoute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
