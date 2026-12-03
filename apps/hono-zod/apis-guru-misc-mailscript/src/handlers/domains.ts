import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AddDomainRequestSchema } from '../components'

export const domainsHandler = new Hono()
  .get('/domains', (c) => { throw new Error('Not implemented') })
  .post('/domains', sValidator('json', AddDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/domains/verify/:domain', sValidator('param', z.object({ domain: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/domains/verify/:domain', sValidator('param', z.object({ domain: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/domains/:domain', sValidator('param', z.object({ domain: z.string() })), (c) => { throw new Error('Not implemented') })
