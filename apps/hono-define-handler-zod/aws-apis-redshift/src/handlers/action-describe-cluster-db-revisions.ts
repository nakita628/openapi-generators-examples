import { Hono } from 'hono'
import {
  getActionDescribeClusterDbRevisionsHandler,
  postActionDescribeClusterDbRevisionsHandler,
} from '../routes'

export const actionDescribeClusterDbRevisionsHandler = new Hono()
  .get(
    '/#Action=DescribeClusterDbRevisions',
    getActionDescribeClusterDbRevisionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClusterDbRevisions',
    postActionDescribeClusterDbRevisionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
