import { Hono } from 'hono'
import {
  getActionDeleteLocalGatewayRouteTableHandler,
  postActionDeleteLocalGatewayRouteTableHandler,
} from '../routes'

export const actionDeleteLocalGatewayRouteTableHandler = new Hono()
  .get(
    '/#Action=DeleteLocalGatewayRouteTable',
    getActionDeleteLocalGatewayRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteLocalGatewayRouteTable',
    postActionDeleteLocalGatewayRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
