import { Hono } from 'hono'
import {
  getActionDescribePublicIpv4PoolsHandler,
  postActionDescribePublicIpv4PoolsHandler,
} from '../routes'

export const actionDescribePublicIpv4PoolsHandler = new Hono()
  .get(
    '/#Action=DescribePublicIpv4Pools',
    getActionDescribePublicIpv4PoolsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribePublicIpv4Pools',
    postActionDescribePublicIpv4PoolsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
