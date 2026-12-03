import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const domainsHandler = new Hono()
  .get('/domains/:domain/check', sValidator('param', type({ domain: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/domains/:domain/rank', sValidator('param', type({ domain: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/domains/:domain/whois',
    sValidator('param', type({ domain: 'string' })),
    sValidator('query', type({ 'format?': "'raw' | 'formatted' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
