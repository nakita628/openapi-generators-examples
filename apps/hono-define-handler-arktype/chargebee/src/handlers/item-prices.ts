import { Hono } from 'hono'
import {
  getItemPricesItemPriceIdHandler,
  postItemPricesItemPriceIdHandler,
  postItemPricesItemPriceIdDeleteHandler,
  getItemPricesItemPriceIdApplicableItemPricesHandler,
  getItemPricesItemPriceIdApplicableItemsHandler,
  getItemPricesHandler,
  postItemPricesHandler,
  postItemPricesItemPriceIdDifferentialPricesHandler,
} from '../routes'

export const itemPricesHandler = new Hono()
  .get(
    '/item_prices/:item-price-id',
    getItemPricesItemPriceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item_prices/:item-price-id',
    postItemPricesItemPriceIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item_prices/:item-price-id/delete',
    postItemPricesItemPriceIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/item_prices/:item-price-id/applicable_item_prices',
    getItemPricesItemPriceIdApplicableItemPricesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/item_prices/:item-price-id/applicable_items',
    getItemPricesItemPriceIdApplicableItemsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/item_prices',
    getItemPricesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item_prices',
    postItemPricesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item_prices/:item-price-id/differential_prices',
    postItemPricesItemPriceIdDifferentialPricesHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
