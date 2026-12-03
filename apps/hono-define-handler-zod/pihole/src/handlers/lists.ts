import { Hono } from 'hono'
import {
  getListsListHandler,
  putListsListHandler,
  deleteListsListHandler,
  getListsHandler,
  postListsHandler,
} from '../routes'

export const listsHandler = new Hono()
  .get(
    '/lists/:list',
    getListsListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:list',
    putListsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/lists/:list',
    deleteListsListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists',
    getListsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lists',
    postListsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
