import { Hono } from 'hono'
import {
  getActionDescribeOrderableDBInstanceOptionsHandler,
  postActionDescribeOrderableDBInstanceOptionsHandler,
} from '../routes'

export const actionDescribeOrderableDbInstanceOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeOrderableDBInstanceOptions',
    getActionDescribeOrderableDBInstanceOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeOrderableDBInstanceOptions',
    postActionDescribeOrderableDBInstanceOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
