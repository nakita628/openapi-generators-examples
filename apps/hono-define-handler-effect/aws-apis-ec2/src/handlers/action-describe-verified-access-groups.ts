import { Hono } from 'hono'
import {
  getActionDescribeVerifiedAccessGroupsHandler,
  postActionDescribeVerifiedAccessGroupsHandler,
} from '../routes'

export const actionDescribeVerifiedAccessGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeVerifiedAccessGroups',
    getActionDescribeVerifiedAccessGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVerifiedAccessGroups',
    postActionDescribeVerifiedAccessGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
