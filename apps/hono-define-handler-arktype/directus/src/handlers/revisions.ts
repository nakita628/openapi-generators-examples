import { Hono } from 'hono'
import { getRevisionsHandler, getRevisionsIdHandler } from '../routes'

export const revisionsHandler = new Hono()
  .get(
    '/revisions',
    getRevisionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/revisions/:id',
    getRevisionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
