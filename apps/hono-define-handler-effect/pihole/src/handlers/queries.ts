import { Hono } from 'hono'
import { getQueriesHandler, getQueriesSuggestionsHandler } from '../routes'

export const queriesHandler = new Hono()
  .get(
    '/queries',
    getQueriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queries/suggestions',
    getQueriesSuggestionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
