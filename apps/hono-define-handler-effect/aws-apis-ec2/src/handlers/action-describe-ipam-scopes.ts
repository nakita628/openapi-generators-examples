import { Hono } from 'hono'
import { getActionDescribeIpamScopesHandler, postActionDescribeIpamScopesHandler } from '../routes'

export const actionDescribeIpamScopesHandler = new Hono()
  .get(
    '/#Action=DescribeIpamScopes',
    getActionDescribeIpamScopesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeIpamScopes',
    postActionDescribeIpamScopesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
