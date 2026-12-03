import { Hono } from 'hono'
import { getActionDescribeIpamsHandler, postActionDescribeIpamsHandler } from '../routes'

export const actionDescribeIpamsHandler = new Hono()
  .get(
    '/#Action=DescribeIpams',
    getActionDescribeIpamsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeIpams',
    postActionDescribeIpamsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
