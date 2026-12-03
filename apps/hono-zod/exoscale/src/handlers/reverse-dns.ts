import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reverseDnsHandler = new Hono()
  .get('/reverse-dns/elastic-ip/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/reverse-dns/elastic-ip/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', z.object({ 'domain-name': z.string().min(1).max(253).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/reverse-dns/elastic-ip/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/reverse-dns/instance/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/reverse-dns/instance/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', z.object({ 'domain-name': z.string().min(1).max(253).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/reverse-dns/instance/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
