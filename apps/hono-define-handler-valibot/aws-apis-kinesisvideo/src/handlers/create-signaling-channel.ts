import { Hono } from 'hono'
import { postCreateSignalingChannelHandler } from '../routes'

export const createSignalingChannelHandler = new Hono().post(
  '/createSignalingChannel',
  postCreateSignalingChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
