import { Hono } from 'hono'
import {
  getItemsHandler,
  postItemsHandler,
  postItemsItemIdDeleteHandler,
  getItemsItemIdHandler,
  postItemsItemIdHandler,
  getItemsItemIdAttachedItemsHandler,
  postItemsItemIdAttachedItemsHandler,
  getItemsItemIdItemEntitlementsHandler,
  postItemsItemIdItemEntitlementsHandler,
} from '../routes'

export const itemsHandler = new Hono()
  .get(
    '/items',
    getItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/items',
    postItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/items/:item-id/delete',
    postItemsItemIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/items/:item-id',
    getItemsItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/items/:item-id',
    postItemsItemIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/items/:item-id/attached_items',
    getItemsItemIdAttachedItemsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/items/:item-id/attached_items',
    postItemsItemIdAttachedItemsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/items/:item-id/item_entitlements',
    getItemsItemIdItemEntitlementsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/items/:item-id/item_entitlements',
    postItemsItemIdItemEntitlementsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
