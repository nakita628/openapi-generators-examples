import { Hono } from 'hono'
import {
  getActionDescribeClusterVersionsHandler,
  postActionDescribeClusterVersionsHandler,
} from '../routes'

export const actionDescribeClusterVersionsHandler = new Hono()
  .get(
    '/#Action=DescribeClusterVersions',
    getActionDescribeClusterVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClusterVersions',
    postActionDescribeClusterVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
