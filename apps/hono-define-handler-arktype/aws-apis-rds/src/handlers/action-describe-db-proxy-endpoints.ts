import { Hono } from 'hono'
import {
  getActionDescribeDBProxyEndpointsHandler,
  postActionDescribeDBProxyEndpointsHandler,
} from '../routes'

export const actionDescribeDbProxyEndpointsHandler = new Hono()
  .get(
    '/#Action=DescribeDBProxyEndpoints',
    getActionDescribeDBProxyEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBProxyEndpoints',
    postActionDescribeDBProxyEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
