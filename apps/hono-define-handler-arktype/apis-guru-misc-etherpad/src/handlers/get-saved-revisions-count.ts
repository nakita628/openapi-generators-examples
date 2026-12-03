import { Hono } from 'hono'
import { getGetSavedRevisionsCountHandler, postGetSavedRevisionsCountHandler } from '../routes'

export const getSavedRevisionsCountHandler = new Hono()
  .get(
    '/getSavedRevisionsCount',
    getGetSavedRevisionsCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getSavedRevisionsCount',
    postGetSavedRevisionsCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
