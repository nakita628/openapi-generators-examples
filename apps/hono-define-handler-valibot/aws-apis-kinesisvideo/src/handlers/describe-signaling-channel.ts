import { Hono } from 'hono'
import { postDescribeSignalingChannelHandler } from '../routes'

export const describeSignalingChannelHandler = new Hono().post(
  '/describeSignalingChannel',
  postDescribeSignalingChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
