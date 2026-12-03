import { Hono } from 'hono'
import { getPingHandler, headPingHandler } from '../routes'

export const pingHandler = new Hono()
  .get(
    '/ping',
    getPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/ping',
    headPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
