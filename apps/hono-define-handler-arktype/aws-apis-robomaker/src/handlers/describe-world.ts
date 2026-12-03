import { Hono } from 'hono'
import { postDescribeWorldHandler } from '../routes'

export const describeWorldHandler = new Hono().post(
  '/describeWorld',
  postDescribeWorldHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
