import { Hono } from 'hono'
import {
  getMessageReactionsHandler,
  postMessageReactionsHandler,
  getMessageReactionsIdHandler,
  deleteMessageReactionsIdHandler,
} from '../routes'

export const messageReactionsHandler = new Hono()
  .get(
    '/message_reactions',
    getMessageReactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/message_reactions',
    postMessageReactionsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/message_reactions/:id',
    getMessageReactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/message_reactions/:id',
    deleteMessageReactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
