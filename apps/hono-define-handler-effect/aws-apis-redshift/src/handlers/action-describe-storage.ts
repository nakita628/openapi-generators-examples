import { Hono } from 'hono'
import { getActionDescribeStorageHandler, postActionDescribeStorageHandler } from '../routes'

export const actionDescribeStorageHandler = new Hono()
  .get(
    '/#Action=DescribeStorage',
    getActionDescribeStorageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeStorage',
    postActionDescribeStorageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
