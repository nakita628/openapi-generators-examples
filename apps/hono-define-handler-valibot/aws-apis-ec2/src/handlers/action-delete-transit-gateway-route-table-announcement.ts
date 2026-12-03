import { Hono } from 'hono'
import {
  getActionDeleteTransitGatewayRouteTableAnnouncementHandler,
  postActionDeleteTransitGatewayRouteTableAnnouncementHandler,
} from '../routes'

export const actionDeleteTransitGatewayRouteTableAnnouncementHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayRouteTableAnnouncement',
    getActionDeleteTransitGatewayRouteTableAnnouncementHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTransitGatewayRouteTableAnnouncement',
    postActionDeleteTransitGatewayRouteTableAnnouncementHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
