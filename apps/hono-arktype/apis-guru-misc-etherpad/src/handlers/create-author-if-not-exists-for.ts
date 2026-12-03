import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const createAuthorIfNotExistsForHandler = new Hono()
  .get(
    '/createAuthorIfNotExistsFor',
    sValidator('query', type({ 'authorMapper?': 'string', 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createAuthorIfNotExistsFor',
    sValidator('query', type({ 'authorMapper?': 'string', 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
