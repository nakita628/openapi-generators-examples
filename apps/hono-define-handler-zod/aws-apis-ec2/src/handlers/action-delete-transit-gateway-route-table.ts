import { Hono } from 'hono'
import {
  getActionDeleteTransitGatewayRouteTableHandler,
  postActionDeleteTransitGatewayRouteTableHandler,
} from '../routes'

export const actionDeleteTransitGatewayRouteTableHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayRouteTable',
    getActionDeleteTransitGatewayRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTransitGatewayRouteTable',
    postActionDeleteTransitGatewayRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
