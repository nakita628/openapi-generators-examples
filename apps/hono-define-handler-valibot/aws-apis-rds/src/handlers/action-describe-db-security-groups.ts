import { Hono } from 'hono'
import {
  getActionDescribeDBSecurityGroupsHandler,
  postActionDescribeDBSecurityGroupsHandler,
} from '../routes'

export const actionDescribeDbSecurityGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeDBSecurityGroups',
    getActionDescribeDBSecurityGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBSecurityGroups',
    postActionDescribeDBSecurityGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
