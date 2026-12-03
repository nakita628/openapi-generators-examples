import { Hono } from 'hono'
import {
  getActionDescribeReservedDBInstancesHandler,
  postActionDescribeReservedDBInstancesHandler,
} from '../routes'

export const actionDescribeReservedDbInstancesHandler = new Hono()
  .get(
    '/#Action=DescribeReservedDBInstances',
    getActionDescribeReservedDBInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReservedDBInstances',
    postActionDescribeReservedDBInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
