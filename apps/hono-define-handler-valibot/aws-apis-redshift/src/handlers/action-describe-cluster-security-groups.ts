import { Hono } from 'hono'
import {
  getActionDescribeClusterSecurityGroupsHandler,
  postActionDescribeClusterSecurityGroupsHandler,
} from '../routes'

export const actionDescribeClusterSecurityGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeClusterSecurityGroups',
    getActionDescribeClusterSecurityGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClusterSecurityGroups',
    postActionDescribeClusterSecurityGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
