import { Hono } from 'hono'
import {
  getActionGetTransitGatewayRouteTableAssociationsHandler,
  postActionGetTransitGatewayRouteTableAssociationsHandler,
} from '../routes'

export const actionGetTransitGatewayRouteTableAssociationsHandler = new Hono()
  .get(
    '/#Action=GetTransitGatewayRouteTableAssociations',
    getActionGetTransitGatewayRouteTableAssociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetTransitGatewayRouteTableAssociations',
    postActionGetTransitGatewayRouteTableAssociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
