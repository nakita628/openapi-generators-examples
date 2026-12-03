import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const domainsHandler = new Hono()
  .get('/domains', (c) => { throw new Error('Not implemented') })
  .get('/domains/:domainId', sValidator('param', type({ domainId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
