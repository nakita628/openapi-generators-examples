import { Hono } from 'hono'
import {
  getListsPopularHandler,
  getListsTrendingHandler,
  getListsIdHandler,
  getListsIdCommentsSortHandler,
  getListsIdItemsTypeHandler,
  getListsIdLikesHandler,
} from '../routes'

export const listsHandler = new Hono()
  .get(
    '/lists/popular',
    getListsPopularHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/trending',
    getListsTrendingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:id',
    getListsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:id/comments/:sort',
    getListsIdCommentsSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:id/items/:type',
    getListsIdItemsTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:id/likes',
    getListsIdLikesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
