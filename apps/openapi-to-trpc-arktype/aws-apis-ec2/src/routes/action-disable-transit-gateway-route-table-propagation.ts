import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisableTransitGatewayRouteTablePropagationRouter = t.router({
  getActionDisableTransitGatewayRouteTablePropagation: t.procedure
    .input(
      type({
        TransitGatewayRouteTableId: 'string',
        'TransitGatewayAttachmentId?': 'string',
        'DryRun?': 'boolean',
        'TransitGatewayRouteTableAnnouncementId?': 'string',
        Action: "'DisableTransitGatewayRouteTablePropagation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableTransitGatewayRouteTablePropagation: t.procedure
    .input(
      type({ Action: "'DisableTransitGatewayRouteTablePropagation'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
