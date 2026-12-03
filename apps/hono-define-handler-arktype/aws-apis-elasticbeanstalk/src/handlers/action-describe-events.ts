import { Hono } from 'hono'
import { getActionDescribeEventsHandler, postActionDescribeEventsHandler } from '../routes'

export const actionDescribeEventsHandler = new Hono()
  .get(
    '/#Action=DescribeEvents',
    getActionDescribeEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeEvents',
    postActionDescribeEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
