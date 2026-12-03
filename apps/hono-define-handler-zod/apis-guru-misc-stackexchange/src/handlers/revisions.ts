import { Hono } from 'hono'
import { getRevisionsIdsHandler } from '../routes'

export const revisionsHandler = new Hono().get(
  '/revisions/:ids',
  getRevisionsIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
