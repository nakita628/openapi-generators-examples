import { Hono } from 'hono'
import {
  getActionDescribeDBClusterBacktracksHandler,
  postActionDescribeDBClusterBacktracksHandler,
} from '../routes'

export const actionDescribeDbClusterBacktracksHandler = new Hono()
  .get(
    '/#Action=DescribeDBClusterBacktracks',
    getActionDescribeDBClusterBacktracksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBClusterBacktracks',
    postActionDescribeDBClusterBacktracksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
