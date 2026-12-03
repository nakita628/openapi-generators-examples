import { Hono } from 'hono'
import { getActionDescribeTypeHandler, postActionDescribeTypeHandler } from '../routes'

export const actionDescribeTypeHandler = new Hono()
  .get(
    '/#Action=DescribeType',
    getActionDescribeTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeType',
    postActionDescribeTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
