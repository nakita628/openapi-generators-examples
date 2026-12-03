import { Hono } from 'hono'
import { getServerInfoHandler, getServerPingHandler } from '../routes'

export const serverHandler = new Hono()
  .get(
    '/server/info',
    getServerInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/server/ping',
    getServerPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
