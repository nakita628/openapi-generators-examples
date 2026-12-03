import { Hono } from 'hono'
import { getActionDescribeIpv6PoolsHandler, postActionDescribeIpv6PoolsHandler } from '../routes'

export const actionDescribeIpv6PoolsHandler = new Hono()
  .get(
    '/#Action=DescribeIpv6Pools',
    getActionDescribeIpv6PoolsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeIpv6Pools',
    postActionDescribeIpv6PoolsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
