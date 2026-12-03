import { Hono } from 'hono'
import {
  getHoldingsHandler,
  getHoldingsAssetClassificationListHandler,
  getHoldingsHoldingTypeListHandler,
  getHoldingsSecuritiesHandler,
} from '../routes'

export const holdingsHandler = new Hono()
  .get(
    '/holdings',
    getHoldingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/holdings/assetClassificationList',
    getHoldingsAssetClassificationListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/holdings/holdingTypeList',
    getHoldingsHoldingTypeListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/holdings/securities',
    getHoldingsSecuritiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
