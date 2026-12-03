import { Hono } from 'hono'
import {
  getActionDescribeDBProxyTargetGroupsHandler,
  postActionDescribeDBProxyTargetGroupsHandler,
} from '../routes'

export const actionDescribeDbProxyTargetGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeDBProxyTargetGroups',
    getActionDescribeDBProxyTargetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBProxyTargetGroups',
    postActionDescribeDBProxyTargetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
