import { Hono } from 'hono'
import {
  getActionDescribeLoggingStatusHandler,
  postActionDescribeLoggingStatusHandler,
} from '../routes'

export const actionDescribeLoggingStatusHandler = new Hono()
  .get(
    '/#Action=DescribeLoggingStatus',
    getActionDescribeLoggingStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLoggingStatus',
    postActionDescribeLoggingStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
