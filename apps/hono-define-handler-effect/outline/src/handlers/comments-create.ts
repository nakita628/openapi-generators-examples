import { Hono } from 'hono'
import { postCommentsCreateHandler } from '../routes'

export const commentsCreateHandler = new Hono().post(
  '/comments.create',
  postCommentsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
