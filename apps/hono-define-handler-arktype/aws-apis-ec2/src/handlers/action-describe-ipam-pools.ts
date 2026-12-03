import { Hono } from 'hono'
import { getActionDescribeIpamPoolsHandler, postActionDescribeIpamPoolsHandler } from '../routes'

export const actionDescribeIpamPoolsHandler = new Hono()
  .get(
    '/#Action=DescribeIpamPools',
    getActionDescribeIpamPoolsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeIpamPools',
    postActionDescribeIpamPoolsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
