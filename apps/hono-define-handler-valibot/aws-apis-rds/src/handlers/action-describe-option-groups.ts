import { Hono } from 'hono'
import {
  getActionDescribeOptionGroupsHandler,
  postActionDescribeOptionGroupsHandler,
} from '../routes'

export const actionDescribeOptionGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeOptionGroups',
    getActionDescribeOptionGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeOptionGroups',
    postActionDescribeOptionGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
