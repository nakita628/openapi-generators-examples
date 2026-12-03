import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateTransitGatewayRouteRouter = t.router({
  getActionCreateTransitGatewayRoute: t.procedure
    .input(
      type({
        DestinationCidrBlock: 'string',
        TransitGatewayRouteTableId: 'string',
        'TransitGatewayAttachmentId?': 'string',
        'Blackhole?': 'boolean',
        'DryRun?': 'boolean',
        Action: "'CreateTransitGatewayRoute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayRoute: t.procedure
    .input(type({ Action: "'CreateTransitGatewayRoute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
