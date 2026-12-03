import { Hono } from 'hono'
import {
  getActionDescribeDBInstanceAutomatedBackupsHandler,
  postActionDescribeDBInstanceAutomatedBackupsHandler,
} from '../routes'

export const actionDescribeDbInstanceAutomatedBackupsHandler = new Hono()
  .get(
    '/#Action=DescribeDBInstanceAutomatedBackups',
    getActionDescribeDBInstanceAutomatedBackupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBInstanceAutomatedBackups',
    postActionDescribeDBInstanceAutomatedBackupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
