import { Hono } from 'hono'
import {
  getCardHandler,
  postCardHandler,
  putCardCardIdHandler,
  deleteCardCardIdHandler,
} from '../routes'

export const cardHandler = new Hono()
  .get(
    '/card',
    getCardHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/card',
    postCardHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/card/:card_id',
    putCardCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/card/:card_id',
    deleteCardCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
