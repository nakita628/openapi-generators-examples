import { Hono } from 'hono'
import {
  getActionDescribeInstancesHealthHandler,
  postActionDescribeInstancesHealthHandler,
} from '../routes'

export const actionDescribeInstancesHealthHandler = new Hono()
  .get(
    '/#Action=DescribeInstancesHealth',
    getActionDescribeInstancesHealthHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeInstancesHealth',
    postActionDescribeInstancesHealthHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
