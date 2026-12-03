import { Hono } from 'hono'
import {
  getActionDescribeChangeSetHooksHandler,
  postActionDescribeChangeSetHooksHandler,
} from '../routes'

export const actionDescribeChangeSetHooksHandler = new Hono()
  .get(
    '/#Action=DescribeChangeSetHooks',
    getActionDescribeChangeSetHooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeChangeSetHooks',
    postActionDescribeChangeSetHooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
