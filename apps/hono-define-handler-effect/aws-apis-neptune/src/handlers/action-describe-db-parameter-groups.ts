import { Hono } from 'hono'
import {
  getActionDescribeDBParameterGroupsHandler,
  postActionDescribeDBParameterGroupsHandler,
} from '../routes'

export const actionDescribeDbParameterGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeDBParameterGroups',
    getActionDescribeDBParameterGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBParameterGroups',
    postActionDescribeDBParameterGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
