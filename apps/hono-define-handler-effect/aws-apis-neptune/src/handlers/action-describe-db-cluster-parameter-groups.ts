import { Hono } from 'hono'
import {
  getActionDescribeDBClusterParameterGroupsHandler,
  postActionDescribeDBClusterParameterGroupsHandler,
} from '../routes'

export const actionDescribeDbClusterParameterGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeDBClusterParameterGroups',
    getActionDescribeDBClusterParameterGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBClusterParameterGroups',
    postActionDescribeDBClusterParameterGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
