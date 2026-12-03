import { Hono } from 'hono'
import { postDescribeTransactionHandler } from '../routes'

export const describeTransactionHandler = new Hono().post(
  '/DescribeTransaction',
  postDescribeTransactionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
