import { Hono } from 'hono'
import { postCommentsRemoveReactionHandler } from '../routes'

export const commentsRemoveReactionHandler = new Hono().post(
  '/comments.remove_reaction',
  postCommentsRemoveReactionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
