import { Hono } from 'hono'
import {
  getActionDeleteTransitGatewayRouteHandler,
  postActionDeleteTransitGatewayRouteHandler,
} from '../routes'

export const actionDeleteTransitGatewayRouteHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayRoute',
    getActionDeleteTransitGatewayRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTransitGatewayRoute',
    postActionDeleteTransitGatewayRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
