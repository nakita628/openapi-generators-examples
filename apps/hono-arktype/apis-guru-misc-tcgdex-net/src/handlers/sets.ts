import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const setsHandler = new Hono()
  .get('/sets', (c) => { throw new Error('Not implemented') })
  .get('/sets/:set', sValidator('param', type({ set: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/sets/:set/:cardLocalId',
    sValidator('param', type({ set: 'string', cardLocalId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
