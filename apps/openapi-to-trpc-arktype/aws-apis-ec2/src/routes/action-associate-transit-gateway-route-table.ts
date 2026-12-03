import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAssociateTransitGatewayRouteTableRouter = t.router({
  getActionAssociateTransitGatewayRouteTable: t.procedure
    .input(
      type({
        TransitGatewayRouteTableId: 'string',
        TransitGatewayAttachmentId: 'string',
        'DryRun?': 'boolean',
        Action: "'AssociateTransitGatewayRouteTable'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateTransitGatewayRouteTable: t.procedure
    .input(type({ Action: "'AssociateTransitGatewayRouteTable'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
