import { Hono } from 'hono'
import { getLogsDnsmasqHandler, getLogsFtlHandler, getLogsWebserverHandler } from '../routes'

export const logsHandler = new Hono()
  .get(
    '/logs/dnsmasq',
    getLogsDnsmasqHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/ftl',
    getLogsFtlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/webserver',
    getLogsWebserverHandler(async (c) => { throw new Error('Not implemented') }),
  )
