import { Hono } from 'hono'
import {
  getActionDescribeTargetGroupsHandler,
  postActionDescribeTargetGroupsHandler,
} from '../routes'

export const actionDescribeTargetGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeTargetGroups',
    getActionDescribeTargetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTargetGroups',
    postActionDescribeTargetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
