import { Hono } from 'hono'
import {
  getActionDescribeClusterSubnetGroupsHandler,
  postActionDescribeClusterSubnetGroupsHandler,
} from '../routes'

export const actionDescribeClusterSubnetGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeClusterSubnetGroups',
    getActionDescribeClusterSubnetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClusterSubnetGroups',
    postActionDescribeClusterSubnetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
