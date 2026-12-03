import { Hono } from 'hono'
import {
  getActionDescribeDBClusterEndpointsHandler,
  postActionDescribeDBClusterEndpointsHandler,
} from '../routes'

export const actionDescribeDbClusterEndpointsHandler = new Hono()
  .get(
    '/#Action=DescribeDBClusterEndpoints',
    getActionDescribeDBClusterEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBClusterEndpoints',
    postActionDescribeDBClusterEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
