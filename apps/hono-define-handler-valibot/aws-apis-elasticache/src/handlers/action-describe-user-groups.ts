import { Hono } from 'hono'
import { getActionDescribeUserGroupsHandler, postActionDescribeUserGroupsHandler } from '../routes'

export const actionDescribeUserGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeUserGroups',
    getActionDescribeUserGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeUserGroups',
    postActionDescribeUserGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
