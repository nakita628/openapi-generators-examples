import { Hono } from 'hono'
import {
  getWalletsHandler,
  postWalletsHandler,
  getWalletsLagoIdHandler,
  putWalletsLagoIdHandler,
  deleteWalletsLagoIdHandler,
  postWalletsLagoIdMetadataHandler,
  deleteWalletsLagoIdMetadataHandler,
  patchWalletsLagoIdMetadataHandler,
  deleteWalletsLagoIdMetadataKeyHandler,
  getWalletsLagoIdWalletTransactionsHandler,
} from '../routes'

export const walletsHandler = new Hono()
  .get(
    '/wallets',
    getWalletsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallets',
    postWalletsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wallets/:lago_id',
    getWalletsLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wallets/:lago_id',
    putWalletsLagoIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wallets/:lago_id',
    deleteWalletsLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallets/:lago_id/metadata',
    postWalletsLagoIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wallets/:lago_id/metadata',
    deleteWalletsLagoIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/wallets/:lago_id/metadata',
    patchWalletsLagoIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wallets/:lago_id/metadata/:key',
    deleteWalletsLagoIdMetadataKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wallets/:lago_id/wallet_transactions',
    getWalletsLagoIdWalletTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
