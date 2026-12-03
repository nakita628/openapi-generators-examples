import { Hono } from 'hono'
import {
  getActionDescribeDBProxyTargetsHandler,
  postActionDescribeDBProxyTargetsHandler,
} from '../routes'

export const actionDescribeDbProxyTargetsHandler = new Hono()
  .get(
    '/#Action=DescribeDBProxyTargets',
    getActionDescribeDBProxyTargetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBProxyTargets',
    postActionDescribeDBProxyTargetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
