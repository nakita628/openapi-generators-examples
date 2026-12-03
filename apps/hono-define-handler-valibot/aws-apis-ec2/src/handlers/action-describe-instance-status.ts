import { Hono } from 'hono'
import {
  getActionDescribeInstanceStatusHandler,
  postActionDescribeInstanceStatusHandler,
} from '../routes'

export const actionDescribeInstanceStatusHandler = new Hono()
  .get(
    '/#Action=DescribeInstanceStatus',
    getActionDescribeInstanceStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeInstanceStatus',
    postActionDescribeInstanceStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
