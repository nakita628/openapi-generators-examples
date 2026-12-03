import { Hono } from 'hono'
import { getListAuthorsOfPadHandler, postListAuthorsOfPadHandler } from '../routes'

export const listAuthorsOfPadHandler = new Hono()
  .get(
    '/listAuthorsOfPad',
    getListAuthorsOfPadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listAuthorsOfPad',
    postListAuthorsOfPadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
