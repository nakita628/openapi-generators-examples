import { Hono } from 'hono'
import { getMinKeepAliveVersionHandler } from '../routes'

export const minKeepAliveVersionHandler = new Hono().get(
  '/min_keep_alive_version',
  getMinKeepAliveVersionHandler(async (c) => { throw new Error('Not implemented') }),
)
