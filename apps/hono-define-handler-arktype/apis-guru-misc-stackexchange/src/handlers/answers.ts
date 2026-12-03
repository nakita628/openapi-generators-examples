import { Hono } from 'hono'
import { getAnswersHandler, getAnswersIdsHandler, getAnswersIdsCommentsHandler } from '../routes'

export const answersHandler = new Hono()
  .get(
    '/answers',
    getAnswersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/answers/:ids',
    getAnswersIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/answers/:ids/comments',
    getAnswersIdsCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
