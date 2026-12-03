import { Hono } from 'hono'
import { getListPadsOfAuthorHandler, postListPadsOfAuthorHandler } from '../routes'

export const listPadsOfAuthorHandler = new Hono()
  .get(
    '/listPadsOfAuthor',
    getListPadsOfAuthorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listPadsOfAuthor',
    postListPadsOfAuthorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
