import { Hono } from 'hono'
import {
  getApiStatusHandler,
  getApiIndexHandler,
  getApiV2BlockIndexHeightHandler,
  getApiV2BlockBlockIdHandler,
  getApiV2RawblockBlockIdHandler,
  getApiV2BlockFiltersIndexHandler,
  getApiV2TxTxidHandler,
  getApiV2TxSpecificTxidHandler,
  getApiRawtxTxidHandler,
  getApiV2SendtxHexHandler,
  postApiV2SendtxIndexHandler,
  getApiV2AddressAddressHandler,
  getApiV2XpubXpubHandler,
  getApiV2UtxoDescriptorHandler,
  getApiV2BalancehistoryDescriptorHandler,
  getApiV2ContractContractHandler,
  getApiV2EstimatefeeBlocksHandler,
  getApiV2FeestatsBlockIdHandler,
  getApiV2TickersIndexHandler,
  getApiV2MultiTickersIndexHandler,
  getApiV2TickersListIndexHandler,
  getApiV1BlockIndexHeightHandler,
  getApiV1TxTxidHandler,
  getApiV1AddressAddressHandler,
  getApiV1UtxoAddressHandler,
  getApiV1BlockBlockIdHandler,
  getApiV1EstimatefeeBlocksHandler,
  getApiV1SendtxHexHandler,
  postApiV1SendtxIndexHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/status',
    getApiStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/',
    getApiIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/block-index/:height',
    getApiV2BlockIndexHeightHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/block/:blockId',
    getApiV2BlockBlockIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/rawblock/:blockId',
    getApiV2RawblockBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/block-filters/',
    getApiV2BlockFiltersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tx/:txid',
    getApiV2TxTxidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tx-specific/:txid',
    getApiV2TxSpecificTxidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rawtx/:txid',
    getApiRawtxTxidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/sendtx/:hex',
    getApiV2SendtxHexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/sendtx/',
    postApiV2SendtxIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/address/:address',
    getApiV2AddressAddressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/xpub/:xpub',
    getApiV2XpubXpubHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/utxo/:descriptor',
    getApiV2UtxoDescriptorHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/balancehistory/:descriptor',
    getApiV2BalancehistoryDescriptorHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/contract/:contract',
    getApiV2ContractContractHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/estimatefee/:blocks',
    getApiV2EstimatefeeBlocksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/feestats/:blockId',
    getApiV2FeestatsBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickers/',
    getApiV2TickersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/multi-tickers/',
    getApiV2MultiTickersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickers-list/',
    getApiV2TickersListIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/block-index/:height',
    getApiV1BlockIndexHeightHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tx/:txid',
    getApiV1TxTxidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/address/:address',
    getApiV1AddressAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/utxo/:address',
    getApiV1UtxoAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/block/:blockId',
    getApiV1BlockBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/estimatefee/:blocks',
    getApiV1EstimatefeeBlocksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sendtx/:hex',
    getApiV1SendtxHexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sendtx/',
    postApiV1SendtxIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
