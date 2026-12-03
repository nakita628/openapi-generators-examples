import { Hono } from 'hono'
import { postGetChannelHandler } from '../routes'

export const getChannelHandler = new Hono().post(
  '/GetChannel',
  postGetChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
