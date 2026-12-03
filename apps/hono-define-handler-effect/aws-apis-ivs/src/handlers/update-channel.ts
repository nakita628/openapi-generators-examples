import { Hono } from 'hono'
import { postUpdateChannelHandler } from '../routes'

export const updateChannelHandler = new Hono().post(
  '/UpdateChannel',
  postUpdateChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
