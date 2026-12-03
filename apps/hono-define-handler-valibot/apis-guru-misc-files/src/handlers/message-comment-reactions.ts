import { Hono } from 'hono'
import {
  getMessageCommentReactionsHandler,
  postMessageCommentReactionsHandler,
  getMessageCommentReactionsIdHandler,
  deleteMessageCommentReactionsIdHandler,
} from '../routes'

export const messageCommentReactionsHandler = new Hono()
  .get(
    '/message_comment_reactions',
    getMessageCommentReactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/message_comment_reactions',
    postMessageCommentReactionsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/message_comment_reactions/:id',
    getMessageCommentReactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/message_comment_reactions/:id',
    deleteMessageCommentReactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
