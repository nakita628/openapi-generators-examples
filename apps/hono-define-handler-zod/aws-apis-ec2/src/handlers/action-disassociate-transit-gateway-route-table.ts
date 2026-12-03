import { Hono } from 'hono'
import {
  getActionDisassociateTransitGatewayRouteTableHandler,
  postActionDisassociateTransitGatewayRouteTableHandler,
} from '../routes'

export const actionDisassociateTransitGatewayRouteTableHandler = new Hono()
  .get(
    '/#Action=DisassociateTransitGatewayRouteTable',
    getActionDisassociateTransitGatewayRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateTransitGatewayRouteTable',
    postActionDisassociateTransitGatewayRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
