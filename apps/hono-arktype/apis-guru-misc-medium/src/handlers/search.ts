import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const searchHandler = new Hono()
  .get('/search/articles?query=:query', sValidator('query', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/search/lists?query=:query', sValidator('query', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/search/publications?query=:query',
    sValidator('query', type({ query: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/search/tags?query=:query', sValidator('query', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/search/users?query=:query', sValidator('query', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
