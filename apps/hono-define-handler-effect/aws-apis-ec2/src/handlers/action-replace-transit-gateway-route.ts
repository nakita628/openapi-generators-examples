import { Hono } from 'hono'
import {
  getActionReplaceTransitGatewayRouteHandler,
  postActionReplaceTransitGatewayRouteHandler,
} from '../routes'

export const actionReplaceTransitGatewayRouteHandler = new Hono()
  .get(
    '/#Action=ReplaceTransitGatewayRoute',
    getActionReplaceTransitGatewayRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ReplaceTransitGatewayRoute',
    postActionReplaceTransitGatewayRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
