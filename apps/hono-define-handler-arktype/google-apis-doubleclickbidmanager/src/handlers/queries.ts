import { Hono } from 'hono'
import { getQueriesHandler, getQueriesQueryIdReportsHandler } from '../routes'

export const queriesHandler = new Hono()
  .get(
    '/queries',
    getQueriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queries/:queryId/reports',
    getQueriesQueryIdReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
