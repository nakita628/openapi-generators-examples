import { Hono } from 'hono'
import {
  postCommentsCommentIdDeleteHandler,
  getCommentsCommentIdHandler,
  getCommentsHandler,
  postCommentsHandler,
} from '../routes'

export const commentsHandler = new Hono()
  .post(
    '/comments/:comment-id/delete',
    postCommentsCommentIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comments/:comment-id',
    getCommentsCommentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comments',
    getCommentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/comments',
    postCommentsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
