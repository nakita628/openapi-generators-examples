import { Hono } from 'hono'
import {
  getActionDescribeClassicLinkInstancesHandler,
  postActionDescribeClassicLinkInstancesHandler,
} from '../routes'

export const actionDescribeClassicLinkInstancesHandler = new Hono()
  .get(
    '/#Action=DescribeClassicLinkInstances',
    getActionDescribeClassicLinkInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClassicLinkInstances',
    postActionDescribeClassicLinkInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
