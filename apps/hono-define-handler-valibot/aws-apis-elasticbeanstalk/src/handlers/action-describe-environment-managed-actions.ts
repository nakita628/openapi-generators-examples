import { Hono } from 'hono'
import {
  getActionDescribeEnvironmentManagedActionsHandler,
  postActionDescribeEnvironmentManagedActionsHandler,
} from '../routes'

export const actionDescribeEnvironmentManagedActionsHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironmentManagedActions',
    getActionDescribeEnvironmentManagedActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeEnvironmentManagedActions',
    postActionDescribeEnvironmentManagedActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
