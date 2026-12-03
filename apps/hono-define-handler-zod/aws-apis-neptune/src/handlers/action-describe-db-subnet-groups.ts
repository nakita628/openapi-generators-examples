import { Hono } from 'hono'
import {
  getActionDescribeDBSubnetGroupsHandler,
  postActionDescribeDBSubnetGroupsHandler,
} from '../routes'

export const actionDescribeDbSubnetGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeDBSubnetGroups',
    getActionDescribeDBSubnetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBSubnetGroups',
    postActionDescribeDBSubnetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
