import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const domainsHandler = new Hono()
  .get('/domains', (c) => { throw new Error('Not implemented') })
  .get('/domains/:domainId', sValidator('param', z.object({ domainId: z.uuid() })), (c) => { throw new Error('Not implemented') })
