import { Hono } from 'hono'
import { postCommentsInfoHandler } from '../routes'

export const commentsInfoHandler = new Hono().post(
  '/comments.info',
  postCommentsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
