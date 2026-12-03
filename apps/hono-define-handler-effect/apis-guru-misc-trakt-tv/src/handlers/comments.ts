import { Hono } from 'hono'
import {
  postCommentsHandler,
  getCommentsRecentCommentTypeTypeHandler,
  getCommentsTrendingCommentTypeTypeHandler,
  getCommentsUpdatesCommentTypeTypeHandler,
  getCommentsIdHandler,
  putCommentsIdHandler,
  deleteCommentsIdHandler,
  getCommentsIdItemHandler,
  postCommentsIdLikeHandler,
  deleteCommentsIdLikeHandler,
  getCommentsIdLikesHandler,
  getCommentsIdRepliesHandler,
  postCommentsIdRepliesHandler,
} from '../routes'

export const commentsHandler = new Hono()
  .post(
    '/comments',
    postCommentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comments/recent/:comment_type/:type',
    getCommentsRecentCommentTypeTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comments/trending/:comment_type/:type',
    getCommentsTrendingCommentTypeTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comments/updates/:comment_type/:type',
    getCommentsUpdatesCommentTypeTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comments/:id',
    getCommentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/comments/:id',
    putCommentsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/comments/:id',
    deleteCommentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comments/:id/item',
    getCommentsIdItemHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/comments/:id/like',
    postCommentsIdLikeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/comments/:id/like',
    deleteCommentsIdLikeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comments/:id/likes',
    getCommentsIdLikesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comments/:id/replies',
    getCommentsIdRepliesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/comments/:id/replies',
    postCommentsIdRepliesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
