import { Hono } from 'hono'
import {
  getActionDescribeEnvironmentHealthHandler,
  postActionDescribeEnvironmentHealthHandler,
} from '../routes'

export const actionDescribeEnvironmentHealthHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironmentHealth',
    getActionDescribeEnvironmentHealthHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeEnvironmentHealth',
    postActionDescribeEnvironmentHealthHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
