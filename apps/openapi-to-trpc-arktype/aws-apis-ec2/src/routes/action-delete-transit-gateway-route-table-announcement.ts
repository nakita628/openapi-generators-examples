import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayRouteTableAnnouncementRouter = t.router({
  getActionDeleteTransitGatewayRouteTableAnnouncement: t.procedure
    .input(
      type({
        TransitGatewayRouteTableAnnouncementId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteTransitGatewayRouteTableAnnouncement'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayRouteTableAnnouncement: t.procedure
    .input(
      type({ Action: "'DeleteTransitGatewayRouteTableAnnouncement'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
