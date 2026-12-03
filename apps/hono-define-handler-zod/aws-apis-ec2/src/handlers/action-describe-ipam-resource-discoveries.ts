import { Hono } from 'hono'
import {
  getActionDescribeIpamResourceDiscoveriesHandler,
  postActionDescribeIpamResourceDiscoveriesHandler,
} from '../routes'

export const actionDescribeIpamResourceDiscoveriesHandler = new Hono()
  .get(
    '/#Action=DescribeIpamResourceDiscoveries',
    getActionDescribeIpamResourceDiscoveriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeIpamResourceDiscoveries',
    postActionDescribeIpamResourceDiscoveriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
