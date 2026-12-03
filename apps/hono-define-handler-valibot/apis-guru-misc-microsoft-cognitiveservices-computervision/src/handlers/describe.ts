import { Hono } from 'hono'
import { postDescribeHandler } from '../routes'

export const describeHandler = new Hono().post(
  '/describe',
  postDescribeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
