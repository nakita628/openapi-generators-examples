import { Hono } from 'hono'
import {
  getActionDescribeInstanceRefreshesHandler,
  postActionDescribeInstanceRefreshesHandler,
} from '../routes'

export const actionDescribeInstanceRefreshesHandler = new Hono()
  .get(
    '/#Action=DescribeInstanceRefreshes',
    getActionDescribeInstanceRefreshesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeInstanceRefreshes',
    postActionDescribeInstanceRefreshesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
