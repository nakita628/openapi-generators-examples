import { Hono } from 'hono'
import {
  getActionCreateTransitGatewayRouteTableAnnouncementHandler,
  postActionCreateTransitGatewayRouteTableAnnouncementHandler,
} from '../routes'

export const actionCreateTransitGatewayRouteTableAnnouncementHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayRouteTableAnnouncement',
    getActionCreateTransitGatewayRouteTableAnnouncementHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTransitGatewayRouteTableAnnouncement',
    postActionCreateTransitGatewayRouteTableAnnouncementHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
