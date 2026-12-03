import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const blockHandler = new Hono()
  .get('/block', (c) => { throw new Error('Not implemented') })
  .options('/block', (c) => { throw new Error('Not implemented') })
  .get('/block/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .options('/block/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/block/:id/transaction', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .options('/block/:id/transaction', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/block/:id/transaction/:index',
    sValidator('param', type({ index: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/block/:id/transaction/:index',
    sValidator('param', type({ id: 'string', index: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
