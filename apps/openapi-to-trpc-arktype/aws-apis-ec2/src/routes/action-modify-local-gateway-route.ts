import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyLocalGatewayRouteRouter = t.router({
  getActionModifyLocalGatewayRoute: t.procedure
    .input(
      type({
        'DestinationCidrBlock?': 'string',
        LocalGatewayRouteTableId: 'string',
        'LocalGatewayVirtualInterfaceGroupId?': 'string',
        'NetworkInterfaceId?': 'string',
        'DryRun?': 'boolean',
        'DestinationPrefixListId?': 'string',
        Action: "'ModifyLocalGatewayRoute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyLocalGatewayRoute: t.procedure
    .input(type({ Action: "'ModifyLocalGatewayRoute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
