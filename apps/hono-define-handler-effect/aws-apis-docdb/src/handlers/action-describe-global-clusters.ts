import { Hono } from 'hono'
import {
  getActionDescribeGlobalClustersHandler,
  postActionDescribeGlobalClustersHandler,
} from '../routes'

export const actionDescribeGlobalClustersHandler = new Hono()
  .get(
    '/#Action=DescribeGlobalClusters',
    getActionDescribeGlobalClustersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeGlobalClusters',
    postActionDescribeGlobalClustersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
