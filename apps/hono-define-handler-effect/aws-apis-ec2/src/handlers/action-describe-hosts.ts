import { Hono } from 'hono'
import { getActionDescribeHostsHandler, postActionDescribeHostsHandler } from '../routes'

export const actionDescribeHostsHandler = new Hono()
  .get(
    '/#Action=DescribeHosts',
    getActionDescribeHostsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeHosts',
    postActionDescribeHostsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
