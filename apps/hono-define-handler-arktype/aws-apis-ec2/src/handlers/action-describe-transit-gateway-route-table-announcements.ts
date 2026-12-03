import { Hono } from 'hono'
import {
  getActionDescribeTransitGatewayRouteTableAnnouncementsHandler,
  postActionDescribeTransitGatewayRouteTableAnnouncementsHandler,
} from '../routes'

export const actionDescribeTransitGatewayRouteTableAnnouncementsHandler = new Hono()
  .get(
    '/#Action=DescribeTransitGatewayRouteTableAnnouncements',
    getActionDescribeTransitGatewayRouteTableAnnouncementsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=DescribeTransitGatewayRouteTableAnnouncements',
    postActionDescribeTransitGatewayRouteTableAnnouncementsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
