import { Hono } from 'hono'
import { getConflictHandler, getConflictSearchHandler, postConflictSearchHandler } from '../routes'

export const conflictHandler = new Hono()
  .get(
    '/conflict',
    getConflictHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conflict/search',
    getConflictSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conflict/search',
    postConflictSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
