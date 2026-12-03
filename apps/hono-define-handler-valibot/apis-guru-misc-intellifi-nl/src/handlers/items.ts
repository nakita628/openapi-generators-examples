import { Hono } from 'hono'
import {
  getItemsHandler,
  postItemsHandler,
  getItemsIdHandler,
  putItemsIdHandler,
  deleteItemsIdHandler,
} from '../routes'

export const itemsHandler = new Hono()
  .get(
    '/items',
    getItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/items',
    postItemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/items/:id',
    getItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/items/:id',
    putItemsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/items/:id',
    deleteItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
