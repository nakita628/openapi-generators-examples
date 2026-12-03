import { Hono } from 'hono'
import {
  getActionDescribeVpnConnectionsHandler,
  postActionDescribeVpnConnectionsHandler,
} from '../routes'

export const actionDescribeVpnConnectionsHandler = new Hono()
  .get(
    '/#Action=DescribeVpnConnections',
    getActionDescribeVpnConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVpnConnections',
    postActionDescribeVpnConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
