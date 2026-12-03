import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionEnableTransitGatewayRouteTablePropagationRouter = t.router({
  getActionEnableTransitGatewayRouteTablePropagation: t.procedure
    .input(
      type({
        TransitGatewayRouteTableId: 'string',
        'TransitGatewayAttachmentId?': 'string',
        'DryRun?': 'boolean',
        'TransitGatewayRouteTableAnnouncementId?': 'string',
        Action: "'EnableTransitGatewayRouteTablePropagation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableTransitGatewayRouteTablePropagation: t.procedure
    .input(type({ Action: "'EnableTransitGatewayRouteTablePropagation'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
