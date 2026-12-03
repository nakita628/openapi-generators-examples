import { Hono } from 'hono'
import {
  getActionDescribeDBInstancesHandler,
  postActionDescribeDBInstancesHandler,
} from '../routes'

export const actionDescribeDbInstancesHandler = new Hono()
  .get(
    '/#Action=DescribeDBInstances',
    getActionDescribeDBInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBInstances',
    postActionDescribeDBInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
