import { Hono } from 'hono'
import { postDescribeAcceleratorsHandler } from '../routes'

export const describeAcceleratorsHandler = new Hono().post(
  '/describe-accelerators',
  postDescribeAcceleratorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
