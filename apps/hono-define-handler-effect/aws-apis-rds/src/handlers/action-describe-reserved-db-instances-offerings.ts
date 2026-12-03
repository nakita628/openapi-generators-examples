import { Hono } from 'hono'
import {
  getActionDescribeReservedDBInstancesOfferingsHandler,
  postActionDescribeReservedDBInstancesOfferingsHandler,
} from '../routes'

export const actionDescribeReservedDbInstancesOfferingsHandler = new Hono()
  .get(
    '/#Action=DescribeReservedDBInstancesOfferings',
    getActionDescribeReservedDBInstancesOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReservedDBInstancesOfferings',
    postActionDescribeReservedDBInstancesOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
