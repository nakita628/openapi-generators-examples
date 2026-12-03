import { Hono } from 'hono'
import {
  getActionDescribeEnvironmentsHandler,
  postActionDescribeEnvironmentsHandler,
} from '../routes'

export const actionDescribeEnvironmentsHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironments',
    getActionDescribeEnvironmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeEnvironments',
    postActionDescribeEnvironmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
