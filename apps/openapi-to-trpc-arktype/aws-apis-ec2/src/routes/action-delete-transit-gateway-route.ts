import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayRouteRouter = t.router({
  getActionDeleteTransitGatewayRoute: t.procedure
    .input(
      type({
        TransitGatewayRouteTableId: 'string',
        DestinationCidrBlock: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteTransitGatewayRoute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayRoute: t.procedure
    .input(type({ Action: "'DeleteTransitGatewayRoute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
