import { Hono } from 'hono'
import {
  getActionDeleteLocalGatewayRouteHandler,
  postActionDeleteLocalGatewayRouteHandler,
} from '../routes'

export const actionDeleteLocalGatewayRouteHandler = new Hono()
  .get(
    '/#Action=DeleteLocalGatewayRoute',
    getActionDeleteLocalGatewayRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteLocalGatewayRoute',
    postActionDeleteLocalGatewayRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
