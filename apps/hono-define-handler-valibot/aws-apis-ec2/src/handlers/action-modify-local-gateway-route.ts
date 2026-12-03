import { Hono } from 'hono'
import {
  getActionModifyLocalGatewayRouteHandler,
  postActionModifyLocalGatewayRouteHandler,
} from '../routes'

export const actionModifyLocalGatewayRouteHandler = new Hono()
  .get(
    '/#Action=ModifyLocalGatewayRoute',
    getActionModifyLocalGatewayRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyLocalGatewayRoute',
    postActionModifyLocalGatewayRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
