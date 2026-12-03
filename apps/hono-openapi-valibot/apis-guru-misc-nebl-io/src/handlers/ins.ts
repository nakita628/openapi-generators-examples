import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
} from '../components'

export const insHandler = new Hono()
  .get(
    '/ins/addr/:address',
    describeRoute({
      description: 'Returns NEBL address object containing information on a specific address',
      operationId: 'getAddress',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAddressResponseSchema) } },
          description: 'Object containing address info',
        },
      },
      summary: 'Returns address object',
      tags: ['Insight'],
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/balance',
    describeRoute({
      description: 'Returns NEBL address balance in satoshis',
      operationId: 'getAddressBalance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAddressBalanceResponseSchema) } },
          description: 'Address balance',
        },
      },
      summary: 'Returns address balance in sats',
      tags: ['Insight'],
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/totalReceived',
    describeRoute({
      description: 'Returns total NEBL received by address in satoshis',
      operationId: 'getAddressTotalReceived',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetAddressTotalReceivedResponseSchema) },
          },
          description: 'Total received by address',
        },
      },
      summary: 'Returns total received by address in sats',
      tags: ['Insight'],
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/totalSent',
    describeRoute({
      description: 'Returns total NEBL sent by address in satoshis',
      operationId: 'getAddressTotalSent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAddressTotalSentResponseSchema) } },
          description: 'Total sent by address',
        },
      },
      summary: 'Returns total sent by address in sats',
      tags: ['Insight'],
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/unconfirmedBalance',
    describeRoute({
      description: 'Returns NEBL address unconfirmed balance in satoshis',
      operationId: 'getAddressUnconfirmedBalance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetAddressUnconfirmedBalanceResponseSchema) },
          },
          description: 'Address unconfirmed balance',
        },
      },
      summary: 'Returns address unconfirmed balance in sats',
      tags: ['Insight'],
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/utxo',
    describeRoute({
      description: 'Returns information on each Unspent Transaction Output contained at an address',
      operationId: 'getAddressUtxos',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAddressUtxosResponseSchema) } },
          description: 'UTXOs at an address',
        },
      },
      summary: 'Returns all UTXOs at a given address',
      tags: ['Insight'],
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/block-index/:blockindex',
    describeRoute({
      description: 'Returns the block hash of a block at a given block index',
      operationId: 'getBlockIndex',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetBlockIndexResponseSchema) } },
          description: 'Object containing block hash',
        },
      },
      summary: 'Returns block hash of block',
      tags: ['Insight'],
    }),
    validator(
      'param',
      v.object({
        blockindex: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/block/:blockhash',
    describeRoute({
      description: 'Returns blockchain data for a given block based upon the block hash',
      operationId: 'getBlock',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetBlockResponseSchema) } },
          description: 'Object containing all information on a blockchain block',
        },
      },
      summary: 'Returns information regarding a Neblio block',
      tags: ['Insight'],
    }),
    validator('param', v.object({ blockhash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/rawtx/:txid',
    describeRoute({
      description: 'Returns raw transaction hex representing a NEBL transaction',
      operationId: 'getRawTx',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetRawTxResponseSchema) } },
          description: 'Object containing raw hex of transaction',
        },
      },
      summary: 'Returns raw transaction hex',
      tags: ['Insight'],
    }),
    validator('param', v.object({ txid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/status',
    describeRoute({
      description:
        'Utility API for calling several blockchain node functions - getInfo, getDifficulty, getBestBlockHash, getLastBlockHash',
      operationId: 'getStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetStatusResponseSchema) } },
          description: 'Function Response',
        },
      },
      summary: 'Utility API for calling several blockchain node functions',
      tags: ['Insight'],
    }),
    validator('query', v.partial(v.object({ q: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/sync',
    describeRoute({
      description: "Returns information on the node's sync progress",
      operationId: 'getSync',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetSyncResponseSchema) } },
          description: 'Sync Info',
        },
      },
      summary: 'Get node sync status',
      tags: ['Insight'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ins/tx/send',
    describeRoute({
      description:
        'Broadcasts a signed raw transaction to the network. If successful returns the txid of the broadcast trasnaction.\n',
      operationId: 'sendTx',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BroadcastTxResponseSchema) } },
          description: 'An object containing the TXID if the broadcast was successful',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Broadcasts a signed raw transaction to the network (not NTP1 specific)',
      tags: ['Insight'],
    }),
    validator('json', SendTxRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/tx/:txid',
    describeRoute({
      description: 'Returns NEBL transaction object representing a NEBL transaction',
      operationId: 'getTx',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetTxResponseSchema) } },
          description: 'Object containing transaction info',
        },
      },
      summary: 'Returns transaction object',
      tags: ['Insight'],
    }),
    validator('param', v.object({ txid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/txs',
    describeRoute({
      description: 'Returns all transactions by block or address',
      operationId: 'getTxs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetTxsResponseSchema) } },
          description: 'List of transactions',
        },
      },
      summary: 'Get transactions by block or address',
      tags: ['Insight'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          address: v.string(),
          block: v.string(),
          pageNum: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
