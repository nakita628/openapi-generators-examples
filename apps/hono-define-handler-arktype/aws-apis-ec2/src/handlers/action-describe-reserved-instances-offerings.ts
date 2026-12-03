import { Hono } from 'hono'
import {
  getActionDescribeReservedInstancesOfferingsHandler,
  postActionDescribeReservedInstancesOfferingsHandler,
} from '../routes'

export const actionDescribeReservedInstancesOfferingsHandler = new Hono()
  .get(
    '/#Action=DescribeReservedInstancesOfferings',
    getActionDescribeReservedInstancesOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReservedInstancesOfferings',
    postActionDescribeReservedInstancesOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
