import { Hono } from 'hono'
import { getActionDescribeDataSharesHandler, postActionDescribeDataSharesHandler } from '../routes'

export const actionDescribeDataSharesHandler = new Hono()
  .get(
    '/#Action=DescribeDataShares',
    getActionDescribeDataSharesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDataShares',
    postActionDescribeDataSharesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
