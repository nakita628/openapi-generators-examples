import { Hono } from 'hono'
import {
  getActionEnableTransitGatewayRouteTablePropagationHandler,
  postActionEnableTransitGatewayRouteTablePropagationHandler,
} from '../routes'

export const actionEnableTransitGatewayRouteTablePropagationHandler = new Hono()
  .get(
    '/#Action=EnableTransitGatewayRouteTablePropagation',
    getActionEnableTransitGatewayRouteTablePropagationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableTransitGatewayRouteTablePropagation',
    postActionEnableTransitGatewayRouteTablePropagationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
