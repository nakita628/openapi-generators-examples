import { Hono } from 'hono'
import { getCreateAuthorHandler, postCreateAuthorHandler } from '../routes'

export const createAuthorHandler = new Hono()
  .get(
    '/createAuthor',
    getCreateAuthorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/createAuthor',
    postCreateAuthorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
