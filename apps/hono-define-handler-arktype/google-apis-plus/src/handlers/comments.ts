import { Hono } from 'hono'
import { getCommentsCommentIdHandler } from '../routes'

export const commentsHandler = new Hono().get(
  '/comments/:commentId',
  getCommentsCommentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
