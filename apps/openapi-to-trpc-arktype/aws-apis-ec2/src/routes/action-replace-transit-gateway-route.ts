import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionReplaceTransitGatewayRouteRouter = t.router({
  getActionReplaceTransitGatewayRoute: t.procedure
    .input(
      type({
        DestinationCidrBlock: 'string',
        TransitGatewayRouteTableId: 'string',
        'TransitGatewayAttachmentId?': 'string',
        'Blackhole?': 'boolean',
        'DryRun?': 'boolean',
        Action: "'ReplaceTransitGatewayRoute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceTransitGatewayRoute: t.procedure
    .input(type({ Action: "'ReplaceTransitGatewayRoute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
