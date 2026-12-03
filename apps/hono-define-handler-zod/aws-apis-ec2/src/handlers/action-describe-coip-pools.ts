import { Hono } from 'hono'
import { getActionDescribeCoipPoolsHandler, postActionDescribeCoipPoolsHandler } from '../routes'

export const actionDescribeCoipPoolsHandler = new Hono()
  .get(
    '/#Action=DescribeCoipPools',
    getActionDescribeCoipPoolsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeCoipPools',
    postActionDescribeCoipPoolsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
