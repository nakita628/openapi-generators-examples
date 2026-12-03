import { Hono } from 'hono'
import {
  getActionDescribeReservedNodeOfferingsHandler,
  postActionDescribeReservedNodeOfferingsHandler,
} from '../routes'

export const actionDescribeReservedNodeOfferingsHandler = new Hono()
  .get(
    '/#Action=DescribeReservedNodeOfferings',
    getActionDescribeReservedNodeOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReservedNodeOfferings',
    postActionDescribeReservedNodeOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
