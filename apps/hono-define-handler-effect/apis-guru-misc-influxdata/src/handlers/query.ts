import { Hono } from 'hono'
import {
  postQueryHandler,
  postQueryAnalyzeHandler,
  postQueryAstHandler,
  getQuerySuggestionsHandler,
  getQuerySuggestionsNameHandler,
} from '../routes'

export const queryHandler = new Hono()
  .post(
    '/query',
    postQueryHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/query/analyze',
    postQueryAnalyzeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/query/ast',
    postQueryAstHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/query/suggestions',
    getQuerySuggestionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/query/suggestions/:name',
    getQuerySuggestionsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
