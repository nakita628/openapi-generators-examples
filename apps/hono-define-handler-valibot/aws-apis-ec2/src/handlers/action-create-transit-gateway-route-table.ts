import { Hono } from 'hono'
import {
  getActionCreateTransitGatewayRouteTableHandler,
  postActionCreateTransitGatewayRouteTableHandler,
} from '../routes'

export const actionCreateTransitGatewayRouteTableHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayRouteTable',
    getActionCreateTransitGatewayRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTransitGatewayRouteTable',
    postActionCreateTransitGatewayRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
