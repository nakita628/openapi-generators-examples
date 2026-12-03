import { Hono } from 'hono'
import {
  getActionDescribeClusterParameterGroupsHandler,
  postActionDescribeClusterParameterGroupsHandler,
} from '../routes'

export const actionDescribeClusterParameterGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeClusterParameterGroups',
    getActionDescribeClusterParameterGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClusterParameterGroups',
    postActionDescribeClusterParameterGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
