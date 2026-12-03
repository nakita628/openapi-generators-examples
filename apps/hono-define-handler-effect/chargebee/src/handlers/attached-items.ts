import { Hono } from 'hono'
import {
  getAttachedItemsAttachedItemIdHandler,
  postAttachedItemsAttachedItemIdHandler,
  postAttachedItemsAttachedItemIdDeleteHandler,
} from '../routes'

export const attachedItemsHandler = new Hono()
  .get(
    '/attached_items/:attached-item-id',
    getAttachedItemsAttachedItemIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/attached_items/:attached-item-id',
    postAttachedItemsAttachedItemIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/attached_items/:attached-item-id/delete',
    postAttachedItemsAttachedItemIdDeleteHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
