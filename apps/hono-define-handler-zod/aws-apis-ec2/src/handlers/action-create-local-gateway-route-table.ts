import { Hono } from 'hono'
import {
  getActionCreateLocalGatewayRouteTableHandler,
  postActionCreateLocalGatewayRouteTableHandler,
} from '../routes'

export const actionCreateLocalGatewayRouteTableHandler = new Hono()
  .get(
    '/#Action=CreateLocalGatewayRouteTable',
    getActionCreateLocalGatewayRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateLocalGatewayRouteTable',
    postActionCreateLocalGatewayRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
