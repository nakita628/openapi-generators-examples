import { Hono } from 'hono'
import {
  getMessageCommentsHandler,
  postMessageCommentsHandler,
  getMessageCommentsIdHandler,
  deleteMessageCommentsIdHandler,
  patchMessageCommentsIdHandler,
} from '../routes'

export const messageCommentsHandler = new Hono()
  .get(
    '/message_comments',
    getMessageCommentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/message_comments',
    postMessageCommentsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/message_comments/:id',
    getMessageCommentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/message_comments/:id',
    deleteMessageCommentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/message_comments/:id',
    patchMessageCommentsIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
