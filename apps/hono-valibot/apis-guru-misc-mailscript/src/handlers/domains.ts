import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AddDomainRequestSchema } from '../components'

export const domainsHandler = new Hono()
  .get('/domains', (c) => { throw new Error('Not implemented') })
  .post('/domains', sValidator('json', AddDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/domains/verify/:domain', sValidator('param', v.object({ domain: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/domains/verify/:domain', sValidator('param', v.object({ domain: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/domains/:domain', sValidator('param', v.object({ domain: v.string() })), (c) => { throw new Error('Not implemented') })
