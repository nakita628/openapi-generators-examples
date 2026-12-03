import { Hono } from 'hono'
import {
  postItemFamiliesItemFamilyIdDeleteHandler,
  getItemFamiliesHandler,
  postItemFamiliesHandler,
  getItemFamiliesItemFamilyIdHandler,
  postItemFamiliesItemFamilyIdHandler,
} from '../routes'

export const itemFamiliesHandler = new Hono()
  .post(
    '/item_families/:item-family-id/delete',
    postItemFamiliesItemFamilyIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/item_families',
    getItemFamiliesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item_families',
    postItemFamiliesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/item_families/:item-family-id',
    getItemFamiliesItemFamilyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item_families/:item-family-id',
    postItemFamiliesItemFamilyIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
