import { Hono } from 'hono'
import {
  getActionDescribeGlobalReplicationGroupsHandler,
  postActionDescribeGlobalReplicationGroupsHandler,
} from '../routes'

export const actionDescribeGlobalReplicationGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeGlobalReplicationGroups',
    getActionDescribeGlobalReplicationGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeGlobalReplicationGroups',
    postActionDescribeGlobalReplicationGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
