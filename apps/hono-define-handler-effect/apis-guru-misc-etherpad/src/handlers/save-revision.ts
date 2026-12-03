import { Hono } from 'hono'
import { getSaveRevisionHandler, postSaveRevisionHandler } from '../routes'

export const saveRevisionHandler = new Hono()
  .get(
    '/saveRevision',
    getSaveRevisionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/saveRevision',
    postSaveRevisionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
