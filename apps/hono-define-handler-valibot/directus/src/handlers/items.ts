import { Hono } from 'hono'
import {
  getItemsCollectionHandler,
  postItemsCollectionHandler,
  deleteItemsCollectionHandler,
  patchItemsCollectionHandler,
  getItemsCollectionIdHandler,
  deleteItemsCollectionIdHandler,
  patchItemsCollectionIdHandler,
} from '../routes'

export const itemsHandler = new Hono()
  .get(
    '/items/:collection',
    getItemsCollectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/items/:collection',
    postItemsCollectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/items/:collection',
    deleteItemsCollectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/items/:collection',
    patchItemsCollectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/items/:collection/:id',
    getItemsCollectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/items/:collection/:id',
    deleteItemsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/items/:collection/:id',
    patchItemsCollectionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
