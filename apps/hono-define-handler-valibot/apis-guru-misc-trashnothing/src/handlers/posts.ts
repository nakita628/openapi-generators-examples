import { Hono } from 'hono'
import {
  getPostsHandler,
  postPostsHandler,
  getPostsAllHandler,
  getPostsAllChangesHandler,
  getPostsMultipleHandler,
  getPostsSearchHandler,
  getPostsPostIdHandler,
  putPostsPostIdHandler,
  deletePostsPostIdHandler,
  putPostsPostIdBookmarkHandler,
  deletePostsPostIdBookmarkHandler,
  getPostsPostIdDisplayHandler,
  putPostsPostIdPromiseHandler,
  postPostsPostIdReplyHandler,
  postPostsPostIdReportHandler,
  putPostsPostIdSatisfyHandler,
  postPostsPostIdShareHandler,
  putPostsPostIdUnpromiseHandler,
  putPostsPostIdWithdrawHandler,
} from '../routes'

export const postsHandler = new Hono()
  .get(
    '/posts',
    getPostsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/posts',
    postPostsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/posts/all',
    getPostsAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/posts/all/changes',
    getPostsAllChangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/posts/multiple',
    getPostsMultipleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/posts/search',
    getPostsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/posts/:post_id',
    getPostsPostIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/posts/:post_id',
    putPostsPostIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/posts/:post_id',
    deletePostsPostIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/posts/:post_id/bookmark',
    putPostsPostIdBookmarkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/posts/:post_id/bookmark',
    deletePostsPostIdBookmarkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/posts/:post_id/display',
    getPostsPostIdDisplayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/posts/:post_id/promise',
    putPostsPostIdPromiseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/posts/:post_id/reply',
    postPostsPostIdReplyHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/posts/:post_id/report',
    postPostsPostIdReportHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/posts/:post_id/satisfy',
    putPostsPostIdSatisfyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/posts/:post_id/share',
    postPostsPostIdShareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/posts/:post_id/unpromise',
    putPostsPostIdUnpromiseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/posts/:post_id/withdraw',
    putPostsPostIdWithdrawHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
