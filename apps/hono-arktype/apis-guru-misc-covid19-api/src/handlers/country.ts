import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const countryHandler = new Hono()
  .get(
    '/country',
    sValidator('query', type({ name: 'string', 'format?': "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/country/all', sValidator('query', type({ 'format?': "'json' | 'xml'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/country/code',
    sValidator('query', type({ code: 'string', 'format?': "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
