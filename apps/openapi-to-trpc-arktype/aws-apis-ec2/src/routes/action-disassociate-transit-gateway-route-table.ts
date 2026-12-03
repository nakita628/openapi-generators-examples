import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisassociateTransitGatewayRouteTableRouter = t.router({
  getActionDisassociateTransitGatewayRouteTable: t.procedure
    .input(
      type({
        TransitGatewayRouteTableId: 'string',
        TransitGatewayAttachmentId: 'string',
        'DryRun?': 'boolean',
        Action: "'DisassociateTransitGatewayRouteTable'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateTransitGatewayRouteTable: t.procedure
    .input(type({ Action: "'DisassociateTransitGatewayRouteTable'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
