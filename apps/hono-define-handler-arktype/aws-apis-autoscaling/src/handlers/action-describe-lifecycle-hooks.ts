import { Hono } from 'hono'
import {
  getActionDescribeLifecycleHooksHandler,
  postActionDescribeLifecycleHooksHandler,
} from '../routes'

export const actionDescribeLifecycleHooksHandler = new Hono()
  .get(
    '/#Action=DescribeLifecycleHooks',
    getActionDescribeLifecycleHooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLifecycleHooks',
    postActionDescribeLifecycleHooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
