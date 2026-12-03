import { Hono } from 'hono'
import {
  getActionDescribeStaleSecurityGroupsHandler,
  postActionDescribeStaleSecurityGroupsHandler,
} from '../routes'

export const actionDescribeStaleSecurityGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeStaleSecurityGroups',
    getActionDescribeStaleSecurityGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeStaleSecurityGroups',
    postActionDescribeStaleSecurityGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
