import { Hono } from 'hono'
import {
  getCommentsCommentIdIndexHandler,
  putCommentsCommentIdIndexHandler,
  deleteCommentsCommentIdIndexHandler,
} from '../routes'

export const commentsHandler = new Hono()
  .get(
    '/comments/:comment_id/',
    getCommentsCommentIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/comments/:comment_id/',
    putCommentsCommentIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/comments/:comment_id/',
    deleteCommentsCommentIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
