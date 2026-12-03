import { Hono } from 'hono'
import {
  getV1beta3CryptoLocBarsHandler,
  getV1beta3CryptoLocLatestBarsHandler,
  getV1beta3CryptoLocLatestOrderbooksHandler,
  getV1beta3CryptoLocLatestQuotesHandler,
  getV1beta3CryptoLocLatestTradesHandler,
  getV1beta3CryptoLocQuotesHandler,
  getV1beta3CryptoLocSnapshotsHandler,
  getV1beta3CryptoLocTradesHandler,
} from '../routes'

export const v1beta3Handler = new Hono()
  .get(
    '/v1beta3/crypto/:loc/bars',
    getV1beta3CryptoLocBarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/crypto/:loc/latest/bars',
    getV1beta3CryptoLocLatestBarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/crypto/:loc/latest/orderbooks',
    getV1beta3CryptoLocLatestOrderbooksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/crypto/:loc/latest/quotes',
    getV1beta3CryptoLocLatestQuotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/crypto/:loc/latest/trades',
    getV1beta3CryptoLocLatestTradesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/crypto/:loc/quotes',
    getV1beta3CryptoLocQuotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/crypto/:loc/snapshots',
    getV1beta3CryptoLocSnapshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/crypto/:loc/trades',
    getV1beta3CryptoLocTradesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
