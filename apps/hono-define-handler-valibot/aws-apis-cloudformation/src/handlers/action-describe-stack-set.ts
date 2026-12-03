import { Hono } from 'hono'
import { getActionDescribeStackSetHandler, postActionDescribeStackSetHandler } from '../routes'

export const actionDescribeStackSetHandler = new Hono()
  .get(
    '/#Action=DescribeStackSet',
    getActionDescribeStackSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeStackSet',
    postActionDescribeStackSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
