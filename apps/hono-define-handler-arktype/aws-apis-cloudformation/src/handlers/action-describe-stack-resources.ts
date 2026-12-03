import { Hono } from 'hono'
import {
  getActionDescribeStackResourcesHandler,
  postActionDescribeStackResourcesHandler,
} from '../routes'

export const actionDescribeStackResourcesHandler = new Hono()
  .get(
    '/#Action=DescribeStackResources',
    getActionDescribeStackResourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeStackResources',
    postActionDescribeStackResourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
