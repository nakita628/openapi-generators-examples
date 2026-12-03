import { Hono } from 'hono'
import { getActionDescribeInstancesHandler, postActionDescribeInstancesHandler } from '../routes'

export const actionDescribeInstancesHandler = new Hono()
  .get(
    '/#Action=DescribeInstances',
    getActionDescribeInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeInstances',
    postActionDescribeInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
