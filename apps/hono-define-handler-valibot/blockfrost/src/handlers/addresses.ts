import { Hono } from 'hono'
import {
  getAddressesAddressHandler,
  getAddressesAddressExtendedHandler,
  getAddressesAddressTotalHandler,
  getAddressesAddressUtxosHandler,
  getAddressesAddressUtxosAssetHandler,
  getAddressesAddressTxsHandler,
  getAddressesAddressTransactionsHandler,
} from '../routes'

export const addressesHandler = new Hono()
  .get(
    '/addresses/:address',
    getAddressesAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addresses/:address/extended',
    getAddressesAddressExtendedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addresses/:address/total',
    getAddressesAddressTotalHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addresses/:address/utxos',
    getAddressesAddressUtxosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addresses/:address/utxos/:asset',
    getAddressesAddressUtxosAssetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addresses/:address/txs',
    getAddressesAddressTxsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addresses/:address/transactions',
    getAddressesAddressTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
