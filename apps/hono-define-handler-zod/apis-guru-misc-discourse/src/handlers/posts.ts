import { Hono } from 'hono'
import {
  getPostsIdJsonHandler,
  putPostsIdJsonHandler,
  deletePostsIdJsonHandler,
  putPostsIdLockedJsonHandler,
  getPostsIdRepliesJsonHandler,
} from '../routes'

export const postsHandler = new Hono()
  .get(
    '/posts/:id.json',
    getPostsIdJsonHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/posts/:id.json',
    putPostsIdJsonHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/posts/:id.json',
    deletePostsIdJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/posts/:id/locked.json',
    putPostsIdLockedJsonHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/posts/:id/replies.json',
    getPostsIdRepliesJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
