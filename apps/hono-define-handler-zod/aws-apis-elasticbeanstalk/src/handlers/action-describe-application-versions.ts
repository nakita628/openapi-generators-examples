import { Hono } from 'hono'
import {
  getActionDescribeApplicationVersionsHandler,
  postActionDescribeApplicationVersionsHandler,
} from '../routes'

export const actionDescribeApplicationVersionsHandler = new Hono()
  .get(
    '/#Action=DescribeApplicationVersions',
    getActionDescribeApplicationVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeApplicationVersions',
    postActionDescribeApplicationVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
