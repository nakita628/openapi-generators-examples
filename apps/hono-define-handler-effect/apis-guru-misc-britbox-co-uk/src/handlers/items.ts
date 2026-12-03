import { Hono } from 'hono'
import {
  getItemsIdHandler,
  getItemsIdChildrenHandler,
  getItemsIdRelatedHandler,
  getItemsIdVideosHandler,
  getItemsItemIdNextHandler,
} from '../routes'

export const itemsHandler = new Hono()
  .get(
    '/items/:id',
    getItemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/items/:id/children',
    getItemsIdChildrenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/items/:id/related',
    getItemsIdRelatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/items/:id/videos',
    getItemsIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/items/:itemId/next',
    getItemsItemIdNextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
