import { Hono } from 'hono'
import { getActionDescribeWarmPoolHandler, postActionDescribeWarmPoolHandler } from '../routes'

export const actionDescribeWarmPoolHandler = new Hono()
  .get(
    '/#Action=DescribeWarmPool',
    getActionDescribeWarmPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeWarmPool',
    postActionDescribeWarmPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
