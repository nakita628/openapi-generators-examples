import { Hono } from 'hono'
import { postCommentsUpdateHandler } from '../routes'

export const commentsUpdateHandler = new Hono().post(
  '/comments.update',
  postCommentsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
