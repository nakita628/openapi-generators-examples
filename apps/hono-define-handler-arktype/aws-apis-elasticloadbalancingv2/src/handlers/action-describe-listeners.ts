import { Hono } from 'hono'
import { getActionDescribeListenersHandler, postActionDescribeListenersHandler } from '../routes'

export const actionDescribeListenersHandler = new Hono()
  .get(
    '/#Action=DescribeListeners',
    getActionDescribeListenersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeListeners',
    postActionDescribeListenersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
