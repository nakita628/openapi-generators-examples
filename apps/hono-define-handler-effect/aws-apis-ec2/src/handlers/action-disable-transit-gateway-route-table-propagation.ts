import { Hono } from 'hono'
import {
  getActionDisableTransitGatewayRouteTablePropagationHandler,
  postActionDisableTransitGatewayRouteTablePropagationHandler,
} from '../routes'

export const actionDisableTransitGatewayRouteTablePropagationHandler = new Hono()
  .get(
    '/#Action=DisableTransitGatewayRouteTablePropagation',
    getActionDisableTransitGatewayRouteTablePropagationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableTransitGatewayRouteTablePropagation',
    postActionDisableTransitGatewayRouteTablePropagationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
