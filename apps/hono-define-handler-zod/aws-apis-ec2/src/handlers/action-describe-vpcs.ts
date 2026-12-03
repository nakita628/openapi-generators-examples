import { Hono } from 'hono'
import { getActionDescribeVpcsHandler, postActionDescribeVpcsHandler } from '../routes'

export const actionDescribeVpcsHandler = new Hono()
  .get(
    '/#Action=DescribeVpcs',
    getActionDescribeVpcsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVpcs',
    postActionDescribeVpcsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
