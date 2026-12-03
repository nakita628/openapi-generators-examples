import { Hono } from 'hono'
import {
  getCommentsHandler,
  getCommentsIdsHandler,
  postCommentsIdDeleteHandler,
  postCommentsIdEditHandler,
} from '../routes'

export const commentsHandler = new Hono()
  .get(
    '/comments',
    getCommentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comments/:ids',
    getCommentsIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/comments/:id/delete',
    postCommentsIdDeleteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/comments/:id/edit',
    postCommentsIdEditHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
