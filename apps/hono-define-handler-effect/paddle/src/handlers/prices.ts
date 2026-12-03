import { Hono } from 'hono'
import {
  getPricesHandler,
  postPricesHandler,
  getPricesPriceIdHandler,
  patchPricesPriceIdHandler,
} from '../routes'

export const pricesHandler = new Hono()
  .get(
    '/prices',
    getPricesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prices',
    postPricesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prices/:price_id',
    getPricesPriceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/prices/:price_id',
    patchPricesPriceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
