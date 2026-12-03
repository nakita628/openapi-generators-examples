import { Hono } from 'hono'
import { getActionDescribeDBClustersHandler, postActionDescribeDBClustersHandler } from '../routes'

export const actionDescribeDbClustersHandler = new Hono()
  .get(
    '/#Action=DescribeDBClusters',
    getActionDescribeDBClustersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBClusters',
    postActionDescribeDBClustersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
