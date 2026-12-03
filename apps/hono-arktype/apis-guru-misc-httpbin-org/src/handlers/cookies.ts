import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cookiesHandler = new Hono()
  .get('/cookies', (c) => { throw new Error('Not implemented') })
  .get('/cookies/delete', sValidator('query', type({ 'freeform?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/cookies/set', sValidator('query', type({ 'freeform?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/cookies/set/:name/:value',
    sValidator('param', type({ name: 'string', value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
