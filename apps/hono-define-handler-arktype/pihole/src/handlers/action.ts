import { Hono } from 'hono'
import {
  postActionGravityHandler,
  postActionRestartdnsHandler,
  postActionFlushLogsHandler,
  postActionFlushArpHandler,
  postActionFlushNetworkHandler,
} from '../routes'

export const actionHandler = new Hono()
  .post(
    '/action/gravity',
    postActionGravityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/action/restartdns',
    postActionRestartdnsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/action/flush/logs',
    postActionFlushLogsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/action/flush/arp',
    postActionFlushArpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/action/flush/network',
    postActionFlushNetworkHandler(async (c) => { throw new Error('Not implemented') }),
  )
