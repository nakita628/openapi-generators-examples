import { Hono } from 'hono'
import {
  getCommentsCommentIdHandler,
  putCommentsCommentIdHandler,
  deleteCommentsCommentIdHandler,
  postCommentsHandler,
} from '../routes'

export const commentsHandler = new Hono()
  .get(
    '/comments/:comment_id',
    getCommentsCommentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/comments/:comment_id',
    putCommentsCommentIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/comments/:comment_id',
    deleteCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/comments',
    postCommentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
