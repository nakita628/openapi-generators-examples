import { Hono } from 'hono'
import { postCommentsDeleteHandler } from '../routes'

export const commentsDeleteHandler = new Hono().post(
  '/comments.delete',
  postCommentsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
