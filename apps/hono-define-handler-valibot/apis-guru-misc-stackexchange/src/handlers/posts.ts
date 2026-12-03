import { Hono } from 'hono'
import {
  getPostsHandler,
  getPostsIdsHandler,
  getPostsIdsCommentsHandler,
  getPostsIdsRevisionsHandler,
  getPostsIdsSuggestedEditsHandler,
  postPostsIdCommentsAddHandler,
} from '../routes'

export const postsHandler = new Hono()
  .get(
    '/posts',
    getPostsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/posts/:ids',
    getPostsIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/posts/:ids/comments',
    getPostsIdsCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/posts/:ids/revisions',
    getPostsIdsRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/posts/:ids/suggested-edits',
    getPostsIdsSuggestedEditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/posts/:id/comments/add',
    postPostsIdCommentsAddHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
