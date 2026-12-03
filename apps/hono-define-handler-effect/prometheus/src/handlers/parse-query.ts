import { Hono } from 'hono'
import { getParseQueryHandler, postParseQueryHandler } from '../routes'

export const parseQueryHandler = new Hono()
  .get(
    '/parse_query',
    getParseQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/parse_query',
    postParseQueryHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
