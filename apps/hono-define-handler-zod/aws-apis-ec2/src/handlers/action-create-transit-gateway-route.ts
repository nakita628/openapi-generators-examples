import { Hono } from 'hono'
import {
  getActionCreateTransitGatewayRouteHandler,
  postActionCreateTransitGatewayRouteHandler,
} from '../routes'

export const actionCreateTransitGatewayRouteHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayRoute',
    getActionCreateTransitGatewayRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTransitGatewayRoute',
    postActionCreateTransitGatewayRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
