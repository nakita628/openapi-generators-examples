import { Hono } from 'hono'
import { getActionDescribeSubnetsHandler, postActionDescribeSubnetsHandler } from '../routes'

export const actionDescribeSubnetsHandler = new Hono()
  .get(
    '/#Action=DescribeSubnets',
    getActionDescribeSubnetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSubnets',
    postActionDescribeSubnetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
