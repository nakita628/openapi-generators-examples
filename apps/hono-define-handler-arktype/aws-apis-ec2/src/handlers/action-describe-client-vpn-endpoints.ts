import { Hono } from 'hono'
import {
  getActionDescribeClientVpnEndpointsHandler,
  postActionDescribeClientVpnEndpointsHandler,
} from '../routes'

export const actionDescribeClientVpnEndpointsHandler = new Hono()
  .get(
    '/#Action=DescribeClientVpnEndpoints',
    getActionDescribeClientVpnEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClientVpnEndpoints',
    postActionDescribeClientVpnEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
