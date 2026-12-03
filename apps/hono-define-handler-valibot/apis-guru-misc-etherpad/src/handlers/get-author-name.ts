import { Hono } from 'hono'
import { getGetAuthorNameHandler, postGetAuthorNameHandler } from '../routes'

export const getAuthorNameHandler = new Hono()
  .get(
    '/getAuthorName',
    getGetAuthorNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getAuthorName',
    postGetAuthorNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
