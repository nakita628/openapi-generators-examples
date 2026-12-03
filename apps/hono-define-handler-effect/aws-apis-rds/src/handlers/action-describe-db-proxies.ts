import { Hono } from 'hono'
import { getActionDescribeDBProxiesHandler, postActionDescribeDBProxiesHandler } from '../routes'

export const actionDescribeDbProxiesHandler = new Hono()
  .get(
    '/#Action=DescribeDBProxies',
    getActionDescribeDBProxiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBProxies',
    postActionDescribeDBProxiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
