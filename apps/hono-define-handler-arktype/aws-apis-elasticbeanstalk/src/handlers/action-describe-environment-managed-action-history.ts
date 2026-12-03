import { Hono } from 'hono'
import {
  getActionDescribeEnvironmentManagedActionHistoryHandler,
  postActionDescribeEnvironmentManagedActionHistoryHandler,
} from '../routes'

export const actionDescribeEnvironmentManagedActionHistoryHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironmentManagedActionHistory',
    getActionDescribeEnvironmentManagedActionHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeEnvironmentManagedActionHistory',
    postActionDescribeEnvironmentManagedActionHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
