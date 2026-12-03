import { Hono } from 'hono'
import {
  getActionDescribeStackEventsHandler,
  postActionDescribeStackEventsHandler,
} from '../routes'

export const actionDescribeStackEventsHandler = new Hono()
  .get(
    '/#Action=DescribeStackEvents',
    getActionDescribeStackEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeStackEvents',
    postActionDescribeStackEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
