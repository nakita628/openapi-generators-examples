import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getRevisionChangesetHandler = new Hono()
  .get(
    '/getRevisionChangeset',
    sValidator('query', type({ 'padID?': 'string', 'rev?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getRevisionChangeset',
    sValidator('query', type({ 'padID?': 'string', 'rev?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
