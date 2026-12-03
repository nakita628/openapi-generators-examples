import { Hono } from 'hono'
import {
  getOfferManagerPvtOffersHandler,
  getOfferManagerPvtProductProductIdHandler,
  getOfferManagerPvtProductProductIdSkuSkuIdHandler,
} from '../routes'

export const offerManagerHandler = new Hono()
  .get(
    '/offer-manager/pvt/offers',
    getOfferManagerPvtOffersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offer-manager/pvt/product/:productId',
    getOfferManagerPvtProductProductIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offer-manager/pvt/product/:productId/sku/:skuId',
    getOfferManagerPvtProductProductIdSkuSkuIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
