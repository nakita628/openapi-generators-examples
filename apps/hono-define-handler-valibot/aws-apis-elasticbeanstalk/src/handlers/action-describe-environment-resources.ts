import { Hono } from 'hono'
import {
  getActionDescribeEnvironmentResourcesHandler,
  postActionDescribeEnvironmentResourcesHandler,
} from '../routes'

export const actionDescribeEnvironmentResourcesHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironmentResources',
    getActionDescribeEnvironmentResourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeEnvironmentResources',
    postActionDescribeEnvironmentResourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
