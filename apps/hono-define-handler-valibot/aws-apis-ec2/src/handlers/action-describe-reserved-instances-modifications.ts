import { Hono } from 'hono'
import {
  getActionDescribeReservedInstancesModificationsHandler,
  postActionDescribeReservedInstancesModificationsHandler,
} from '../routes'

export const actionDescribeReservedInstancesModificationsHandler = new Hono()
  .get(
    '/#Action=DescribeReservedInstancesModifications',
    getActionDescribeReservedInstancesModificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReservedInstancesModifications',
    postActionDescribeReservedInstancesModificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
