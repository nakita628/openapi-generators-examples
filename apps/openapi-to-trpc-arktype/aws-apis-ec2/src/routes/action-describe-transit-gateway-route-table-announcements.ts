import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, TransitGatewayRouteTableAnnouncementIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTransitGatewayRouteTableAnnouncementsRouter = t.router({
  getActionDescribeTransitGatewayRouteTableAnnouncements: t.procedure
    .input(
      type({
        'TransitGatewayRouteTableAnnouncementIds?': type(
          type(TransitGatewayRouteTableAnnouncementIdSchema).and('unknown'),
        ).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeTransitGatewayRouteTableAnnouncements'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTransitGatewayRouteTableAnnouncements: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeTransitGatewayRouteTableAnnouncements'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
