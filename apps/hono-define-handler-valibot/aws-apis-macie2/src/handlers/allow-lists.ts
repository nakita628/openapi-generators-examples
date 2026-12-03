import { Hono } from 'hono'
import {
  getAllowListsHandler,
  postAllowListsHandler,
  getAllowListsIdHandler,
  putAllowListsIdHandler,
  deleteAllowListsIdHandler,
} from '../routes'

export const allowListsHandler = new Hono()
  .get(
    '/allow-lists',
    getAllowListsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/allow-lists',
    postAllowListsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/allow-lists/:id',
    getAllowListsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/allow-lists/:id',
    putAllowListsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/allow-lists/:id',
    deleteAllowListsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
