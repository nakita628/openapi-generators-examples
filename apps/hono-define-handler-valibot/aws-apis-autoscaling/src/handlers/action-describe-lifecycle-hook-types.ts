import { Hono } from 'hono'
import {
  getActionDescribeLifecycleHookTypesHandler,
  postActionDescribeLifecycleHookTypesHandler,
} from '../routes'

export const actionDescribeLifecycleHookTypesHandler = new Hono()
  .get(
    '/#Action=DescribeLifecycleHookTypes',
    getActionDescribeLifecycleHookTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLifecycleHookTypes',
    postActionDescribeLifecycleHookTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
