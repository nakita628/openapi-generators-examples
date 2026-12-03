import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const blockHandler = new Hono()
  .get('/block', (c) => { throw new Error('Not implemented') })
  .options('/block', (c) => { throw new Error('Not implemented') })
  .get('/block/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .options('/block/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/block/:id/transaction', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .options('/block/:id/transaction', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/block/:id/transaction/:index',
    sValidator('param', v.object({ index: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/block/:id/transaction/:index',
    sValidator('param', v.object({ id: v.string(), index: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
