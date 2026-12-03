import { Hono } from 'hono'
import {
  getActionDescribeVpnGatewaysHandler,
  postActionDescribeVpnGatewaysHandler,
} from '../routes'

export const actionDescribeVpnGatewaysHandler = new Hono()
  .get(
    '/#Action=DescribeVpnGateways',
    getActionDescribeVpnGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVpnGateways',
    postActionDescribeVpnGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
