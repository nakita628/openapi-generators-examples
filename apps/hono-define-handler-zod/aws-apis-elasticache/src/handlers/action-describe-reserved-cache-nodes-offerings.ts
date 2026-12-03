import { Hono } from 'hono'
import {
  getActionDescribeReservedCacheNodesOfferingsHandler,
  postActionDescribeReservedCacheNodesOfferingsHandler,
} from '../routes'

export const actionDescribeReservedCacheNodesOfferingsHandler = new Hono()
  .get(
    '/#Action=DescribeReservedCacheNodesOfferings',
    getActionDescribeReservedCacheNodesOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReservedCacheNodesOfferings',
    postActionDescribeReservedCacheNodesOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
