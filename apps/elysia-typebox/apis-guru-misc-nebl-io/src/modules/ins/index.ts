import { Elysia } from 'elysia'
import {
  ErrorSchema,
  BroadcastTxResponseSchema,
  GetAddressBalanceResponseSchema,
  GetAddressResponseSchema,
  GetAddressTotalReceivedResponseSchema,
  GetAddressTotalSentResponseSchema,
  GetAddressUnconfirmedBalanceResponseSchema,
  GetAddressUtxosResponseSchema,
  GetBlockIndexResponseSchema,
  GetBlockResponseSchema,
  GetRawTxResponseSchema,
  GetStatusResponseSchema,
  GetSyncResponseSchema,
  GetTxResponseSchema,
  GetTxsResponseSchema,
  SendTxRequestSchema,
} from '../../components/schemas'
import { InsModel } from './model'

export const ins = new Elysia()
  .model({
    Error: ErrorSchema,
    BroadcastTxResponse: BroadcastTxResponseSchema,
    GetAddressBalanceResponse: GetAddressBalanceResponseSchema,
    GetAddressResponse: GetAddressResponseSchema,
    GetAddressTotalReceivedResponse: GetAddressTotalReceivedResponseSchema,
    GetAddressTotalSentResponse: GetAddressTotalSentResponseSchema,
    GetAddressUnconfirmedBalanceResponse: GetAddressUnconfirmedBalanceResponseSchema,
    GetAddressUtxosResponse: GetAddressUtxosResponseSchema,
    GetBlockIndexResponse: GetBlockIndexResponseSchema,
    GetBlockResponse: GetBlockResponseSchema,
    GetRawTxResponse: GetRawTxResponseSchema,
    GetStatusResponse: GetStatusResponseSchema,
    GetSyncResponse: GetSyncResponseSchema,
    GetTxResponse: GetTxResponseSchema,
    GetTxsResponse: GetTxsResponseSchema,
    SendTxRequest: SendTxRequestSchema,
  })
  .get('/ins/addr/:address', ({ params }) => { throw new Error('Not implemented') }, {
    params: InsModel.getAddressParams,
    response: { 200: 'GetAddressResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Returns address object',
      description: 'Returns NEBL address object containing information on a specific address',
      operationId: 'getAddress',
    },
  })
  .get('/ins/addr/:address/balance', ({ params }) => { throw new Error('Not implemented') }, {
    params: InsModel.getAddressBalanceParams,
    response: { 200: 'GetAddressBalanceResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Returns address balance in sats',
      description: 'Returns NEBL address balance in satoshis',
      operationId: 'getAddressBalance',
    },
  })
  .get('/ins/addr/:address/totalReceived', ({ params }) => { throw new Error('Not implemented') }, {
    params: InsModel.getAddressTotalReceivedParams,
    response: { 200: 'GetAddressTotalReceivedResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Returns total received by address in sats',
      description: 'Returns total NEBL received by address in satoshis',
      operationId: 'getAddressTotalReceived',
    },
  })
  .get('/ins/addr/:address/totalSent', ({ params }) => { throw new Error('Not implemented') }, {
    params: InsModel.getAddressTotalSentParams,
    response: { 200: 'GetAddressTotalSentResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Returns total sent by address in sats',
      description: 'Returns total NEBL sent by address in satoshis',
      operationId: 'getAddressTotalSent',
    },
  })
  .get('/ins/addr/:address/unconfirmedBalance', ({ params }) => { throw new Error('Not implemented') }, {
    params: InsModel.getAddressUnconfirmedBalanceParams,
    response: { 200: 'GetAddressUnconfirmedBalanceResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Returns address unconfirmed balance in sats',
      description: 'Returns NEBL address unconfirmed balance in satoshis',
      operationId: 'getAddressUnconfirmedBalance',
    },
  })
  .get('/ins/addr/:address/utxo', ({ params }) => { throw new Error('Not implemented') }, {
    params: InsModel.getAddressUtxosParams,
    response: { 200: 'GetAddressUtxosResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Returns all UTXOs at a given address',
      description: 'Returns information on each Unspent Transaction Output contained at an address',
      operationId: 'getAddressUtxos',
    },
  })
  .get('/ins/block-index/:blockindex', ({ params }) => { throw new Error('Not implemented') }, {
    params: InsModel.getBlockIndexParams,
    response: { 200: 'GetBlockIndexResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Returns block hash of block',
      description: 'Returns the block hash of a block at a given block index',
      operationId: 'getBlockIndex',
    },
  })
  .get('/ins/block/:blockhash', ({ params }) => { throw new Error('Not implemented') }, {
    params: InsModel.getBlockParams,
    response: { 200: 'GetBlockResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Returns information regarding a Neblio block',
      description: 'Returns blockchain data for a given block based upon the block hash',
      operationId: 'getBlock',
    },
  })
  .get('/ins/rawtx/:txid', ({ params }) => { throw new Error('Not implemented') }, {
    params: InsModel.getRawTxParams,
    response: { 200: 'GetRawTxResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Returns raw transaction hex',
      description: 'Returns raw transaction hex representing a NEBL transaction',
      operationId: 'getRawTx',
    },
  })
  .get('/ins/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: InsModel.getStatusQuery,
    response: { 200: 'GetStatusResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Utility API for calling several blockchain node functions',
      description:
        'Utility API for calling several blockchain node functions - getInfo, getDifficulty, getBestBlockHash, getLastBlockHash',
      operationId: 'getStatus',
    },
  })
  .get('/ins/sync', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetSyncResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Get node sync status',
      description: "Returns information on the node's sync progress",
      operationId: 'getSync',
    },
  })
  .post('/ins/tx/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendTxRequest',
    response: { 200: 'BroadcastTxResponse', default: 'Error' },
    detail: {
      tags: ['Insight'],
      summary: 'Broadcasts a signed raw transaction to the network (not NTP1 specific)',
      description:
        'Broadcasts a signed raw transaction to the network. If successful returns the txid of the broadcast trasnaction.\n',
      operationId: 'sendTx',
    },
  })
  .get('/ins/tx/:txid', ({ params }) => { throw new Error('Not implemented') }, {
    params: InsModel.getTxParams,
    response: { 200: 'GetTxResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Returns transaction object',
      description: 'Returns NEBL transaction object representing a NEBL transaction',
      operationId: 'getTx',
    },
  })
  .get('/ins/txs', ({ query }) => { throw new Error('Not implemented') }, {
    query: InsModel.getTxsQuery,
    response: { 200: 'GetTxsResponse' },
    detail: {
      tags: ['Insight'],
      summary: 'Get transactions by block or address',
      description: 'Returns all transactions by block or address',
      operationId: 'getTxs',
    },
  })
