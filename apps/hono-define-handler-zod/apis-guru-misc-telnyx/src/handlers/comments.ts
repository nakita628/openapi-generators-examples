import { Hono } from 'hono'
import {
  getCommentsHandler,
  postCommentsHandler,
  getCommentsIdHandler,
  patchCommentsIdReadHandler,
} from '../routes'

export const commentsHandler = new Hono()
  .get(
    '/comments',
    getCommentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/comments',
    postCommentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comments/:id',
    getCommentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/comments/:id/read',
    patchCommentsIdReadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
