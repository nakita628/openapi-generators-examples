import { Hono } from 'hono'
import {
  getActionDescribeReservedInstancesHandler,
  postActionDescribeReservedInstancesHandler,
} from '../routes'

export const actionDescribeReservedInstancesHandler = new Hono()
  .get(
    '/#Action=DescribeReservedInstances',
    getActionDescribeReservedInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReservedInstances',
    postActionDescribeReservedInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
