import { Hono } from 'hono'
import {
  getItemsHandler,
  putItemsHandler,
  postItemsHandler,
  getItemsItemIDHandler,
  postItemsItemIDHandler,
  deleteItemsItemIDHandler,
  getItemsItemIDHistoryHandler,
  putItemsItemIDHistoryHandler,
} from '../routes'

export const itemsHandler = new Hono()
  .get(
    '/Items',
    getItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Items',
    putItemsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items',
    postItemsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:ItemID',
    getItemsItemIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/:ItemID',
    postItemsItemIDHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Items/:ItemID',
    deleteItemsItemIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:ItemID/History',
    getItemsItemIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Items/:ItemID/History',
    putItemsItemIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
