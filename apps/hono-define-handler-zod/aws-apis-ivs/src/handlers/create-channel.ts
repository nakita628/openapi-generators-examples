import { Hono } from 'hono'
import { postCreateChannelHandler } from '../routes'

export const createChannelHandler = new Hono().post(
  '/CreateChannel',
  postCreateChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
