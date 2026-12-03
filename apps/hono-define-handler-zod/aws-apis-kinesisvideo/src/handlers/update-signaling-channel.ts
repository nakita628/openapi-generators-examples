import { Hono } from 'hono'
import { postUpdateSignalingChannelHandler } from '../routes'

export const updateSignalingChannelHandler = new Hono().post(
  '/updateSignalingChannel',
  postUpdateSignalingChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
