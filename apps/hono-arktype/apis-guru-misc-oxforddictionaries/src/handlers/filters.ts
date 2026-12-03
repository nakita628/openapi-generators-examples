import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filtersHandler = new Hono()
  .get('/filters', sValidator('header', type({ app_id: 'string', app_key: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/filters/:endpoint',
    sValidator('param', type({ endpoint: "'entries' | 'inflections' | 'translations'" })),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
