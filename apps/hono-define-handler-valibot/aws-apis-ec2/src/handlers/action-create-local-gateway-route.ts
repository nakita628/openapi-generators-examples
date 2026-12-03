import { Hono } from 'hono'
import {
  getActionCreateLocalGatewayRouteHandler,
  postActionCreateLocalGatewayRouteHandler,
} from '../routes'

export const actionCreateLocalGatewayRouteHandler = new Hono()
  .get(
    '/#Action=CreateLocalGatewayRoute',
    getActionCreateLocalGatewayRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateLocalGatewayRoute',
    postActionCreateLocalGatewayRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
