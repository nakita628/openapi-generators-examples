import { Hono } from 'hono'
import { postQueriesQueryIdHandler, postQueriesSearchHandler } from '../routes'

export const queriesHandler = new Hono()
  .post(
    '/queries/:queryId',
    postQueriesQueryIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queries/search',
    postQueriesSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
