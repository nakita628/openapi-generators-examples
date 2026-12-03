import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const domainsHandler = new Hono()
  .get('/domains/:domain/check', sValidator('param', v.object({ domain: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/domains/:domain/rank', sValidator('param', v.object({ domain: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/domains/:domain/whois',
    sValidator('param', v.object({ domain: v.string() })),
    sValidator('query', v.partial(v.object({ format: v.picklist(['raw', 'formatted', 'json']) }))),
    (c) => { throw new Error('Not implemented') },
  )
