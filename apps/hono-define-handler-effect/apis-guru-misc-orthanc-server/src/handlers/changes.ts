import { Hono } from 'hono'
import { getChangesHandler, deleteChangesHandler } from '../routes'

export const changesHandler = new Hono()
  .get(
    '/changes',
    getChangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/changes',
    deleteChangesHandler(async (c) => { throw new Error('Not implemented') }),
  )
