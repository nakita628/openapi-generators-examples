import { Hono } from 'hono'
import { getRemoteHealthRemoteHandler } from '../routes'

export const remoteHealthHandler = new Hono().get(
  '/remote_health/:remote',
  getRemoteHealthRemoteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
