import { Hono } from 'hono'
import { postCommentsUnresolveHandler } from '../routes'

export const commentsUnresolveHandler = new Hono().post(
  '/comments.unresolve',
  postCommentsUnresolveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
