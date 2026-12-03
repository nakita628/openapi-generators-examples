import { Hono } from 'hono'
import {
  getInsAddrAddressHandler,
  getInsAddrAddressBalanceHandler,
  getInsAddrAddressTotalReceivedHandler,
  getInsAddrAddressTotalSentHandler,
  getInsAddrAddressUnconfirmedBalanceHandler,
  getInsAddrAddressUtxoHandler,
  getInsBlockIndexBlockindexHandler,
  getInsBlockBlockhashHandler,
  getInsRawtxTxidHandler,
  getInsStatusHandler,
  getInsSyncHandler,
  postInsTxSendHandler,
  getInsTxTxidHandler,
  getInsTxsHandler,
} from '../routes'

export const insHandler = new Hono()
  .get(
    '/ins/addr/:address',
    getInsAddrAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ins/addr/:address/balance',
    getInsAddrAddressBalanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ins/addr/:address/totalReceived',
    getInsAddrAddressTotalReceivedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ins/addr/:address/totalSent',
    getInsAddrAddressTotalSentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ins/addr/:address/unconfirmedBalance',
    getInsAddrAddressUnconfirmedBalanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ins/addr/:address/utxo',
    getInsAddrAddressUtxoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ins/block-index/:blockindex',
    getInsBlockIndexBlockindexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ins/block/:blockhash',
    getInsBlockBlockhashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ins/rawtx/:txid',
    getInsRawtxTxidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ins/status',
    getInsStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ins/sync',
    getInsSyncHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ins/tx/send',
    postInsTxSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ins/tx/:txid',
    getInsTxTxidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ins/txs',
    getInsTxsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
