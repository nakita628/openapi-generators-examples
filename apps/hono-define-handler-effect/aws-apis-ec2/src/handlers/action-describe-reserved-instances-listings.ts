import { Hono } from 'hono'
import {
  getActionDescribeReservedInstancesListingsHandler,
  postActionDescribeReservedInstancesListingsHandler,
} from '../routes'

export const actionDescribeReservedInstancesListingsHandler = new Hono()
  .get(
    '/#Action=DescribeReservedInstancesListings',
    getActionDescribeReservedInstancesListingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReservedInstancesListings',
    postActionDescribeReservedInstancesListingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
