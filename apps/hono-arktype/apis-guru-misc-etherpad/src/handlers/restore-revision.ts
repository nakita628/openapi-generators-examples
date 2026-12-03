import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const restoreRevisionHandler = new Hono()
  .get(
    '/restoreRevision',
    sValidator('query', type({ 'padID?': 'string', 'rev?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restoreRevision',
    sValidator('query', type({ 'padID?': 'string', 'rev?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
