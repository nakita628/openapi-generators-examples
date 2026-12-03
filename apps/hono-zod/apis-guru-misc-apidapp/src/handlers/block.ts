import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const blockHandler = new Hono()
  .get('/block', (c) => { throw new Error('Not implemented') })
  .options('/block', (c) => { throw new Error('Not implemented') })
  .get('/block/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .options('/block/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/block/:id/transaction', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .options('/block/:id/transaction', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/block/:id/transaction/:index',
    sValidator('param', z.object({ index: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/block/:id/transaction/:index',
    sValidator('param', z.object({ id: z.string(), index: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
