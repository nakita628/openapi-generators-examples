import { Hono } from 'hono'
import {
  getActionDescribeTransitGatewayRouteTablesHandler,
  postActionDescribeTransitGatewayRouteTablesHandler,
} from '../routes'

export const actionDescribeTransitGatewayRouteTablesHandler = new Hono()
  .get(
    '/#Action=DescribeTransitGatewayRouteTables',
    getActionDescribeTransitGatewayRouteTablesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTransitGatewayRouteTables',
    postActionDescribeTransitGatewayRouteTablesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
