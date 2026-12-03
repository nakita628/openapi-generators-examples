import { Hono } from 'hono'
import { postDescribeJobLogItemsHandler } from '../routes'

export const describeJobLogItemsHandler = new Hono().post(
  '/DescribeJobLogItems',
  postDescribeJobLogItemsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
