import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const domainsHandler = new Hono()
  .get('/domains/:domain/check', sValidator('param', z.object({ domain: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/domains/:domain/rank', sValidator('param', z.object({ domain: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/domains/:domain/whois',
    sValidator('param', z.object({ domain: z.string() })),
    sValidator('query', z.object({ format: z.enum(['raw', 'formatted', 'json']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
