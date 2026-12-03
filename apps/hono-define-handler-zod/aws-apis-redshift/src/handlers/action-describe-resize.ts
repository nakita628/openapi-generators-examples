import { Hono } from 'hono'
import { getActionDescribeResizeHandler, postActionDescribeResizeHandler } from '../routes'

export const actionDescribeResizeHandler = new Hono()
  .get(
    '/#Action=DescribeResize',
    getActionDescribeResizeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeResize',
    postActionDescribeResizeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
