import { Hono } from 'hono'
import { getRestoreRevisionHandler, postRestoreRevisionHandler } from '../routes'

export const restoreRevisionHandler = new Hono()
  .get(
    '/restoreRevision',
    getRestoreRevisionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restoreRevision',
    postRestoreRevisionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
