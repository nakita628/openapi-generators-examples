import { Hono } from 'hono'
import {
  getActionDescribeSecurityGroupsHandler,
  postActionDescribeSecurityGroupsHandler,
} from '../routes'

export const actionDescribeSecurityGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeSecurityGroups',
    getActionDescribeSecurityGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSecurityGroups',
    postActionDescribeSecurityGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
