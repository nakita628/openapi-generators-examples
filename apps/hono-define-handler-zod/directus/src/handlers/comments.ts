import { Hono } from 'hono'
import {
  getCommentsHandler,
  postCommentsHandler,
  deleteCommentsHandler,
  patchCommentsHandler,
  getCommentsIdHandler,
  deleteCommentsIdHandler,
  patchCommentsIdHandler,
} from '../routes'

export const commentsHandler = new Hono()
  .get(
    '/comments',
    getCommentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/comments',
    postCommentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/comments',
    deleteCommentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/comments',
    patchCommentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comments/:id',
    getCommentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/comments/:id',
    deleteCommentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/comments/:id',
    patchCommentsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
