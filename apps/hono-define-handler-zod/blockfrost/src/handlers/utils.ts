import { Hono } from 'hono'
import {
  getUtilsAddressesXpubXpubRoleIndexHandler,
  postUtilsTxsEvaluateHandler,
  postUtilsTxsEvaluateUtxosHandler,
} from '../routes'

export const utilsHandler = new Hono()
  .get(
    '/utils/addresses/xpub/:xpub/:role/:index',
    getUtilsAddressesXpubXpubRoleIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/utils/txs/evaluate',
    postUtilsTxsEvaluateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/utils/txs/evaluate/utxos',
    postUtilsTxsEvaluateUtxosHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
