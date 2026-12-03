import { Hono } from 'hono'
import { postDeleteSignalingChannelHandler } from '../routes'

export const deleteSignalingChannelHandler = new Hono().post(
  '/deleteSignalingChannel',
  postDeleteSignalingChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
