import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayRouteTableAnnouncementRouter = t.router({
  getActionCreateTransitGatewayRouteTableAnnouncement: t.procedure
    .input(
      type({
        TransitGatewayRouteTableId: 'string',
        PeeringAttachmentId: 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateTransitGatewayRouteTableAnnouncement'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayRouteTableAnnouncement: t.procedure
    .input(
      type({ Action: "'CreateTransitGatewayRouteTableAnnouncement'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
