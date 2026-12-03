import { Hono } from 'hono'
import {
  getActionDescribeReplicationGroupsHandler,
  postActionDescribeReplicationGroupsHandler,
} from '../routes'

export const actionDescribeReplicationGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeReplicationGroups',
    getActionDescribeReplicationGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReplicationGroups',
    postActionDescribeReplicationGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
