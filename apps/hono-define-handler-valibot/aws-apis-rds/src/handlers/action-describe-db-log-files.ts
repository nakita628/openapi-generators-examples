import { Hono } from 'hono'
import { getActionDescribeDBLogFilesHandler, postActionDescribeDBLogFilesHandler } from '../routes'

export const actionDescribeDbLogFilesHandler = new Hono()
  .get(
    '/#Action=DescribeDBLogFiles',
    getActionDescribeDBLogFilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBLogFiles',
    postActionDescribeDBLogFilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
