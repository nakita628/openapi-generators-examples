import { Hono } from 'hono'
import { getDnsBlockingHandler, postDnsBlockingHandler } from '../routes'

export const dnsHandler = new Hono()
  .get(
    '/dns/blocking',
    getDnsBlockingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dns/blocking',
    postDnsBlockingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
