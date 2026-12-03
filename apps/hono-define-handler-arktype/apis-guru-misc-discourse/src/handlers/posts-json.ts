import { Hono } from 'hono'
import { getPostsJsonHandler, postPostsJsonHandler } from '../routes'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    getPostsJsonHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/posts.json',
    postPostsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
