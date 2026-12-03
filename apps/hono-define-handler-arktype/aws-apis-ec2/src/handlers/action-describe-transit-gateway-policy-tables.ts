import { Hono } from 'hono'
import {
  getActionDescribeTransitGatewayPolicyTablesHandler,
  postActionDescribeTransitGatewayPolicyTablesHandler,
} from '../routes'

export const actionDescribeTransitGatewayPolicyTablesHandler = new Hono()
  .get(
    '/#Action=DescribeTransitGatewayPolicyTables',
    getActionDescribeTransitGatewayPolicyTablesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTransitGatewayPolicyTables',
    postActionDescribeTransitGatewayPolicyTablesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
