import { Hono } from 'hono'
import { postCommentsListHandler } from '../routes'

export const commentsListHandler = new Hono().post(
  '/comments.list',
  postCommentsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
