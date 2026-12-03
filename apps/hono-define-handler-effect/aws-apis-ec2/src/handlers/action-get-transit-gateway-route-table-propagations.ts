import { Hono } from 'hono'
import {
  getActionGetTransitGatewayRouteTablePropagationsHandler,
  postActionGetTransitGatewayRouteTablePropagationsHandler,
} from '../routes'

export const actionGetTransitGatewayRouteTablePropagationsHandler = new Hono()
  .get(
    '/#Action=GetTransitGatewayRouteTablePropagations',
    getActionGetTransitGatewayRouteTablePropagationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetTransitGatewayRouteTablePropagations',
    postActionGetTransitGatewayRouteTablePropagationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
