import { Hono } from 'hono'
import {
  getActionDescribeReservedCacheNodesHandler,
  postActionDescribeReservedCacheNodesHandler,
} from '../routes'

export const actionDescribeReservedCacheNodesHandler = new Hono()
  .get(
    '/#Action=DescribeReservedCacheNodes',
    getActionDescribeReservedCacheNodesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReservedCacheNodes',
    postActionDescribeReservedCacheNodesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
