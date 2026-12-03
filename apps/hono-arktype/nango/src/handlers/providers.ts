import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const providersHandler = new Hono()
  .get('/providers', (c) => { throw new Error('Not implemented') })
  .get('/providers/:provider', sValidator('param', type({ provider: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/providers/:provider/templates',
    sValidator('param', type({ provider: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
