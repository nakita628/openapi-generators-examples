import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayRouteTableRouter = t.router({
  getActionDeleteTransitGatewayRouteTable: t.procedure
    .input(
      type({
        TransitGatewayRouteTableId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteTransitGatewayRouteTable'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayRouteTable: t.procedure
    .input(type({ Action: "'DeleteTransitGatewayRouteTable'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
