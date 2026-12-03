import { Hono } from 'hono'
import { getListSavedRevisionsHandler, postListSavedRevisionsHandler } from '../routes'

export const listSavedRevisionsHandler = new Hono()
  .get(
    '/listSavedRevisions',
    getListSavedRevisionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listSavedRevisions',
    postListSavedRevisionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
