import { Hono } from 'hono'
import { postCommentsResolveHandler } from '../routes'

export const commentsResolveHandler = new Hono().post(
  '/comments.resolve',
  postCommentsResolveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
