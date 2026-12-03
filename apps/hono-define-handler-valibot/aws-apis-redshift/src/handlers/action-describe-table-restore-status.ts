import { Hono } from 'hono'
import {
  getActionDescribeTableRestoreStatusHandler,
  postActionDescribeTableRestoreStatusHandler,
} from '../routes'

export const actionDescribeTableRestoreStatusHandler = new Hono()
  .get(
    '/#Action=DescribeTableRestoreStatus',
    getActionDescribeTableRestoreStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTableRestoreStatus',
    postActionDescribeTableRestoreStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
