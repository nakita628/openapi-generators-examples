import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const passportsHandler = new Hono()
  .get('/passports/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/passports/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
