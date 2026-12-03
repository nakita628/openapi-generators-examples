import { Hono } from 'hono'
import { postDescribeStreamHandler } from '../routes'

export const describeStreamHandler = new Hono().post(
  '/describeStream',
  postDescribeStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
