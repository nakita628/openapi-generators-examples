import { Hono } from 'hono'
import { postFileCommentReactionsHandler, deleteFileCommentReactionsIdHandler } from '../routes'

export const fileCommentReactionsHandler = new Hono()
  .post(
    '/file_comment_reactions',
    postFileCommentReactionsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/file_comment_reactions/:id',
    deleteFileCommentReactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
