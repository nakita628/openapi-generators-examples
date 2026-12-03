import { Hono } from 'hono'
import {
  postPriceSheetHandler,
  getPriceSheetAllPagePageSizeHandler,
  postPriceSheetContextHandler,
  getPriceSheetSkuIdHandler,
  deletePriceSheetSkuIdHandler,
  getPriceSheetSkuIdTradePolicyHandler,
} from '../routes'

export const priceSheetHandler = new Hono()
  .post(
    '/price-sheet',
    postPriceSheetHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/price-sheet/all/:page/:pageSize',
    getPriceSheetAllPagePageSizeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/price-sheet/context',
    postPriceSheetContextHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/price-sheet/:skuId',
    getPriceSheetSkuIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/price-sheet/:skuId',
    deletePriceSheetSkuIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/price-sheet/:skuId/:tradePolicy',
    getPriceSheetSkuIdTradePolicyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
