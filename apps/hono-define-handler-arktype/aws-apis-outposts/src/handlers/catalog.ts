import { Hono } from 'hono'
import { getCatalogItemCatalogItemIdHandler, getCatalogItemsHandler } from '../routes'

export const catalogHandler = new Hono()
  .get(
    '/catalog/item/:CatalogItemId',
    getCatalogItemCatalogItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalog/items',
    getCatalogItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
