import { Hono } from 'hono'
import {
  getMessagesIdHandler,
  putMessagesIdHandler,
  postMessagesIdHandler,
  deleteMessagesIdHandler,
  postMessagesIdActionHandler,
  postMessagesIdCommitHandler,
  postMessagesIdReactionHandler,
  deleteMessagesIdReactionTypeHandler,
  getMessagesIdReactionsHandler,
  postMessagesIdTranslateHandler,
  getMessagesParentIdRepliesHandler,
} from '../routes'

export const messagesHandler = new Hono()
  .get(
    '/messages/:id',
    getMessagesIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/messages/:id',
    putMessagesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/:id',
    postMessagesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/messages/:id',
    deleteMessagesIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/:id/action',
    postMessagesIdActionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/:id/commit',
    postMessagesIdCommitHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/:id/reaction',
    postMessagesIdReactionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/messages/:id/reaction/:type',
    deleteMessagesIdReactionTypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/:id/reactions',
    getMessagesIdReactionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/:id/translate',
    postMessagesIdTranslateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/:parent_id/replies',
    getMessagesParentIdRepliesHandler(async (c) => { throw new Error('Not implemented') }),
  )
