import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const saveRevisionHandler = new Hono()
  .get(
    '/saveRevision',
    sValidator('query', type({ 'padID?': 'string', 'rev?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/saveRevision',
    sValidator('query', type({ 'padID?': 'string', 'rev?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
