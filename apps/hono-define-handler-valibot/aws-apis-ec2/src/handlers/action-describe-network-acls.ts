import { Hono } from 'hono'
import {
  getActionDescribeNetworkAclsHandler,
  postActionDescribeNetworkAclsHandler,
} from '../routes'

export const actionDescribeNetworkAclsHandler = new Hono()
  .get(
    '/#Action=DescribeNetworkAcls',
    getActionDescribeNetworkAclsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeNetworkAcls',
    postActionDescribeNetworkAclsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
