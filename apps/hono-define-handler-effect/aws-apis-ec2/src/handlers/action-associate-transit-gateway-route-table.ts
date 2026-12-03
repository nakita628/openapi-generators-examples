import { Hono } from 'hono'
import {
  getActionAssociateTransitGatewayRouteTableHandler,
  postActionAssociateTransitGatewayRouteTableHandler,
} from '../routes'

export const actionAssociateTransitGatewayRouteTableHandler = new Hono()
  .get(
    '/#Action=AssociateTransitGatewayRouteTable',
    getActionAssociateTransitGatewayRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateTransitGatewayRouteTable',
    postActionAssociateTransitGatewayRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
