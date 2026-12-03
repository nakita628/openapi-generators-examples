import { Hono } from 'hono'
import {
  getBouncesHandler,
  deleteBouncesHandler,
  getBouncesIdHandler,
  deleteBouncesIdHandler,
} from '../routes'

export const bouncesHandler = new Hono()
  .get(
    '/bounces',
    getBouncesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bounces',
    deleteBouncesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bounces/:id',
    getBouncesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bounces/:id',
    deleteBouncesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
