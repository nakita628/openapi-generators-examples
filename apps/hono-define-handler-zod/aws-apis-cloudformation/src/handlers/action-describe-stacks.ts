import { Hono } from 'hono'
import { getActionDescribeStacksHandler, postActionDescribeStacksHandler } from '../routes'

export const actionDescribeStacksHandler = new Hono()
  .get(
    '/#Action=DescribeStacks',
    getActionDescribeStacksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeStacks',
    postActionDescribeStacksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
