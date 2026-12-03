import { Hono } from 'hono'
import {
  getAssetsHandler,
  getAssetsAssetHandler,
  getAssetsAssetHistoryHandler,
  getAssetsAssetTxsHandler,
  getAssetsAssetTransactionsHandler,
  getAssetsAssetAddressesHandler,
  getAssetsAssetUtxosHandler,
  getAssetsPolicyPolicyIdHandler,
} from '../routes'

export const assetsHandler = new Hono()
  .get(
    '/assets',
    getAssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:asset',
    getAssetsAssetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:asset/history',
    getAssetsAssetHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:asset/txs',
    getAssetsAssetTxsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:asset/transactions',
    getAssetsAssetTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:asset/addresses',
    getAssetsAssetAddressesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:asset/utxos',
    getAssetsAssetUtxosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/policy/:policy_id',
    getAssetsPolicyPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
