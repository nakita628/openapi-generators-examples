import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const docsHandler = new Hono()
  .get('/docs/search', sValidator('query', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/docs/page', sValidator('query', type({ url: 'string', 'section?': 'string' })), (c) => { throw new Error('Not implemented') })
