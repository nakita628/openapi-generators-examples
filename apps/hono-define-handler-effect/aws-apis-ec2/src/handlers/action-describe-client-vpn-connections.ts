import { Hono } from 'hono'
import {
  getActionDescribeClientVpnConnectionsHandler,
  postActionDescribeClientVpnConnectionsHandler,
} from '../routes'

export const actionDescribeClientVpnConnectionsHandler = new Hono()
  .get(
    '/#Action=DescribeClientVpnConnections',
    getActionDescribeClientVpnConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClientVpnConnections',
    postActionDescribeClientVpnConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
