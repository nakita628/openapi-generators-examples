import { Hono } from 'hono'
import { getListSessionsOfAuthorHandler, postListSessionsOfAuthorHandler } from '../routes'

export const listSessionsOfAuthorHandler = new Hono()
  .get(
    '/listSessionsOfAuthor',
    getListSessionsOfAuthorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listSessionsOfAuthor',
    postListSessionsOfAuthorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
