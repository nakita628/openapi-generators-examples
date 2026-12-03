import { Hono } from 'hono'
import {
  getActionDescribeIdentityIdFormatHandler,
  postActionDescribeIdentityIdFormatHandler,
} from '../routes'

export const actionDescribeIdentityIdFormatHandler = new Hono()
  .get(
    '/#Action=DescribeIdentityIdFormat',
    getActionDescribeIdentityIdFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeIdentityIdFormat',
    postActionDescribeIdentityIdFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
