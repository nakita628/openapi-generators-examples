import { Hono } from 'hono'
import {
  getActionDescribeInstanceEventWindowsHandler,
  postActionDescribeInstanceEventWindowsHandler,
} from '../routes'

export const actionDescribeInstanceEventWindowsHandler = new Hono()
  .get(
    '/#Action=DescribeInstanceEventWindows',
    getActionDescribeInstanceEventWindowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeInstanceEventWindows',
    postActionDescribeInstanceEventWindowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
