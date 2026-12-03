import { Hono } from 'hono'
import {
  getActionDescribeValidDBInstanceModificationsHandler,
  postActionDescribeValidDBInstanceModificationsHandler,
} from '../routes'

export const actionDescribeValidDbInstanceModificationsHandler = new Hono()
  .get(
    '/#Action=DescribeValidDBInstanceModifications',
    getActionDescribeValidDBInstanceModificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeValidDBInstanceModifications',
    postActionDescribeValidDBInstanceModificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
