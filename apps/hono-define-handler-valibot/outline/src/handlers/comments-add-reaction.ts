import { Hono } from 'hono'
import { postCommentsAddReactionHandler } from '../routes'

export const commentsAddReactionHandler = new Hono().post(
  '/comments.add_reaction',
  postCommentsAddReactionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
