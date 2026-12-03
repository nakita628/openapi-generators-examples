import { Hono } from 'hono'
import {
  getListsHandler,
  postListsHandler,
  getListsListIdHandler,
  putListsListIdHandler,
  deleteListsListIdHandler,
} from '../routes'

export const listsHandler = new Hono()
  .get(
    '/lists',
    getListsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lists',
    postListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:list_id',
    getListsListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:list_id',
    putListsListIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/lists/:list_id',
    deleteListsListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
