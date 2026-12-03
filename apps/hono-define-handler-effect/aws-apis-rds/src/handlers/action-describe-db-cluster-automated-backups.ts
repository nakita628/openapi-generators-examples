import { Hono } from 'hono'
import {
  getActionDescribeDBClusterAutomatedBackupsHandler,
  postActionDescribeDBClusterAutomatedBackupsHandler,
} from '../routes'

export const actionDescribeDbClusterAutomatedBackupsHandler = new Hono()
  .get(
    '/#Action=DescribeDBClusterAutomatedBackups',
    getActionDescribeDBClusterAutomatedBackupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBClusterAutomatedBackups',
    postActionDescribeDBClusterAutomatedBackupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
