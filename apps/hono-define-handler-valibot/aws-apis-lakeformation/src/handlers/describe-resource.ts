import { Hono } from 'hono'
import { postDescribeResourceHandler } from '../routes'

export const describeResourceHandler = new Hono().post(
  '/DescribeResource',
  postDescribeResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
