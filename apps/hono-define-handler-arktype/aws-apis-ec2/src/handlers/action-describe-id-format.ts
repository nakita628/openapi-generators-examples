import { Hono } from 'hono'
import { getActionDescribeIdFormatHandler, postActionDescribeIdFormatHandler } from '../routes'

export const actionDescribeIdFormatHandler = new Hono()
  .get(
    '/#Action=DescribeIdFormat',
    getActionDescribeIdFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeIdFormat',
    postActionDescribeIdFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
