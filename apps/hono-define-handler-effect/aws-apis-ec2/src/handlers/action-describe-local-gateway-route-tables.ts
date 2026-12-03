import { Hono } from 'hono'
import {
  getActionDescribeLocalGatewayRouteTablesHandler,
  postActionDescribeLocalGatewayRouteTablesHandler,
} from '../routes'

export const actionDescribeLocalGatewayRouteTablesHandler = new Hono()
  .get(
    '/#Action=DescribeLocalGatewayRouteTables',
    getActionDescribeLocalGatewayRouteTablesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLocalGatewayRouteTables',
    postActionDescribeLocalGatewayRouteTablesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
