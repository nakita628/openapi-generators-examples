import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  BroadcastTxRequestSchema,
  BroadcastTxResponseSchema,
  BurnTokenRequestSchema,
  BurnTokenResponseSchema,
  GetAddressBalanceResponseSchema,
  GetAddressInfoResponseSchema,
  GetAddressResponseSchema,
  GetAddressTotalReceivedResponseSchema,
  GetAddressTotalSentResponseSchema,
  GetAddressUnconfirmedBalanceResponseSchema,
  GetAddressUtxosResponseSchema,
  GetBlockIndexResponseSchema,
  GetBlockResponseSchema,
  GetFaucetResponseSchema,
  GetRawTxResponseSchema,
  GetStatusResponseSchema,
  GetSyncResponseSchema,
  GetTokenHoldersResponseSchema,
  GetTokenIdResponseSchema,
  GetTokenMetadataResponseSchema,
  GetTransactionInfoResponseSchema,
  GetTxResponseSchema,
  GetTxsResponseSchema,
  IssueTokenRequestSchema,
  IssueTokenResponseSchema,
  SendTokenRequestSchema,
  SendTokenResponseSchema,
  SendTxRequestSchema,
} from '../components'

export const testnetHandler = new Hono()
  .get(
    '/testnet/faucet',
    describeRoute({
      description:
        'Withdraw testnet NEBL to your Neblio Testnet address. By default amount is 1500000000 or 15 NEBL and has a max of 50 NEBL. Only 2 withdrawals allowed per 24 hour period.\n',
      operationId: 'testnet_getFaucet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetFaucetResponseSchema) } },
          description: 'Object containing the transaction ID of the withdrawal.',
        },
      },
      summary: 'Withdraws testnet NEBL to the specified address',
      tags: ['Testnet-Faucet'],
    }),
    validator(
      'query',
      v.object({
        address: v.string(),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address',
    describeRoute({
      description: 'Returns NEBL address object containing information on a specific address',
      operationId: 'testnet_getAddress',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAddressResponseSchema) } },
          description: 'Object containing address info',
        },
      },
      summary: 'Returns address object',
      tags: ['Testnet-Insight'],
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/balance',
    describeRoute({
      description: 'Returns NEBL address balance in satoshis',
      operationId: 'testnet_getAddressBalance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAddressBalanceResponseSchema) } },
          description: 'Address balance',
        },
      },
      summary: 'Returns address balance in sats',
      tags: ['Testnet-Insight'],
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/totalReceived',
    describeRoute({
      description: 'Returns total NEBL received by address in satoshis',
      operationId: 'testnet_getAddressTotalReceived',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetAddressTotalReceivedResponseSchema) },
          },
          description: 'Total received by address',
        },
      },
      summary: 'Returns total received by address in sats',
      tags: ['Testnet-Insight'],
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/totalSent',
    describeRoute({
      description: 'Returns total NEBL sent by address in satoshis',
      operationId: 'testnet_getAddressTotalSent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAddressTotalSentResponseSchema) } },
          description: 'Total sent by address',
        },
      },
      summary: 'Returns total sent by address in sats',
      tags: ['Testnet-Insight'],
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/unconfirmedBalance',
    describeRoute({
      description: 'Returns NEBL address unconfirmed balance in satoshis',
      operationId: 'testnet_getAddressUnconfirmedBalance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetAddressUnconfirmedBalanceResponseSchema) },
          },
          description: 'Address unconfirmed balance',
        },
      },
      summary: 'Returns address unconfirmed balance in sats',
      tags: ['Testnet-Insight'],
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/utxo',
    describeRoute({
      description: 'Returns information on each Unspent Transaction Output contained at an address',
      operationId: 'testnet_getAddressUtxos',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAddressUtxosResponseSchema) } },
          description: 'UTXOs at an address',
        },
      },
      summary: 'Returns all UTXOs at a given address',
      tags: ['Testnet-Insight'],
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/block-index/:blockindex',
    describeRoute({
      description: 'Returns the block hash of a block at a given block index',
      operationId: 'testnet_getBlockIndex',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetBlockIndexResponseSchema) } },
          description: 'Object containing block hash',
        },
      },
      summary: 'Returns block hash of block',
      tags: ['Testnet-Insight'],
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
    '/testnet/ins/block/:blockhash',
    describeRoute({
      description: 'Returns blockchain data for a given block based upon the block hash',
      operationId: 'testnet_getBlock',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetBlockResponseSchema) } },
          description: 'Object containing all information on a blockchain block',
        },
      },
      summary: 'Returns information regarding a Neblio block',
      tags: ['Testnet-Insight'],
    }),
    validator('param', v.object({ blockhash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/rawtx/:txid',
    describeRoute({
      description: 'Returns raw transaction hex representing a NEBL transaction',
      operationId: 'testnet_getRawTx',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetRawTxResponseSchema) } },
          description: 'Object containing raw hex of transaction',
        },
      },
      summary: 'Returns raw transaction hex',
      tags: ['Testnet-Insight'],
    }),
    validator('param', v.object({ txid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/status',
    describeRoute({
      description:
        'Utility API for calling several blockchain node functions - getInfo, getDifficulty, getBestBlockHash, getLastBlockHash',
      operationId: 'testnet_getStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetStatusResponseSchema) } },
          description: 'Function Response',
        },
      },
      summary: 'Utility API for calling several blockchain node functions',
      tags: ['Testnet-Insight'],
    }),
    validator('query', v.partial(v.object({ q: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/sync',
    describeRoute({
      description: "Returns information on the node's sync progress",
      operationId: 'testnet_getSync',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetSyncResponseSchema) } },
          description: 'Sync Info',
        },
      },
      summary: 'Get node sync status',
      tags: ['Testnet-Insight'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/testnet/ins/tx/send',
    describeRoute({
      description:
        'Broadcasts a signed raw transaction to the network. If successful returns the txid of the broadcast trasnaction.\n',
      operationId: 'testnet_sendTx',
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
      tags: ['Testnet-Insight'],
    }),
    validator('json', SendTxRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/tx/:txid',
    describeRoute({
      description: 'Returns NEBL transaction object representing a NEBL transaction',
      operationId: 'testnet_getTx',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetTxResponseSchema) } },
          description: 'Object containing transaction info',
        },
      },
      summary: 'Returns transaction object',
      tags: ['Testnet-Insight'],
    }),
    validator('param', v.object({ txid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/txs',
    describeRoute({
      description: 'Returns all transactions by block or address',
      operationId: 'testnet_getTxs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetTxsResponseSchema) } },
          description: 'List of transactions',
        },
      },
      summary: 'Get transactions by block or address',
      tags: ['Testnet-Insight'],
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
  .get(
    '/testnet/ntp1/addressinfo/:address',
    describeRoute({
      description: 'Returns both NEBL and NTP1 token UTXOs held at the given address.\n',
      operationId: 'testnet_getAddressInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAddressInfoResponseSchema) } },
          description: 'An object with an array of UTXOs for this address',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Information On a Neblio Address',
      tags: ['Testnet-NTP1'],
    }),
    validator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/testnet/ntp1/broadcast',
    describeRoute({
      description:
        'Broadcasts a signed raw transaction to the network. If successful returns the txid of the broadcast trasnaction.\n',
      operationId: 'testnet_broadcastTx',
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
      summary: 'Broadcasts a signed raw transaction to the network',
      tags: ['Testnet-NTP1'],
    }),
    validator('json', BroadcastTxRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/testnet/ntp1/burntoken',
    describeRoute({
      description:
        'Builds an unsigned raw transaction that burns an NTP1 token on the Neblio blockchain.\n',
      operationId: 'testnet_burnToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BurnTokenResponseSchema) } },
          description: 'An object representing the tx to burn the token',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Builds a transaction that burns an NTP1 Token',
      tags: ['Testnet-NTP1'],
    }),
    validator('json', BurnTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/testnet/ntp1/issue',
    describeRoute({
      description:
        'Builds an unsigned raw transaction that issues a new NTP1 token on the Neblio blockchain.\n',
      operationId: 'testnet_issueToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IssueTokenResponseSchema) } },
          description: 'An object representing the token created',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Builds a transaction that issues a new NTP1 Token',
      tags: ['Testnet-NTP1'],
    }),
    validator('json', IssueTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/testnet/ntp1/sendtoken',
    describeRoute({
      description:
        'Builds an unsigned raw transaction that sends an NTP1 token on the Neblio blockchain.\n',
      operationId: 'testnet_sendToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SendTokenResponseSchema) } },
          description: 'An object representing the tx to send the token',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Builds a transaction that sends an NTP1 Token',
      tags: ['Testnet-NTP1'],
    }),
    validator('json', SendTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/stakeholders/:tokenid',
    describeRoute({
      description: 'Returns the the the addresses holding a token and how many tokens are held\n',
      operationId: 'testnet_getTokenHolders',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetTokenHoldersResponseSchema) } },
          description: 'An object containing all of the addresses holding a token',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Get Addresses Holding a Token',
      tags: ['Testnet-NTP1'],
    }),
    validator('param', v.object({ tokenid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenid/:tokensymbol',
    describeRoute({
      description:
        'Translates a token symbol to a tokenId if a token exists with that symbol on the network\n',
      operationId: 'testnet_getTokenId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetTokenIdResponseSchema) } },
          description:
            'Object containing the token symbol and ID, if token symbol does not exist on network, empty object is returned.',
        },
      },
      summary: 'Returns the tokenId representing a token',
      tags: ['Testnet-NTP1'],
    }),
    validator('param', v.object({ tokensymbol: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid',
    describeRoute({
      description: 'Returns the metadata associated with a token.\n',
      operationId: 'testnet_getTokenMetadata',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetTokenMetadataResponseSchema) } },
          description: 'An object containing the metadata of a token',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Get Metadata of Token',
      tags: ['Testnet-NTP1'],
    }),
    validator('param', v.object({ tokenid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          verbosity: v.pipe(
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
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid/:utxo',
    describeRoute({
      description:
        'Returns the metadata associated with a token for that specific utxo instead of the issuance transaction.\n',
      operationId: 'testnet_getTokenMetadataOfUtxo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetTokenMetadataResponseSchema) } },
          description: 'An object containing the metadata of a token for a UTXO',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Get UTXO Metadata of Token',
      tags: ['Testnet-NTP1'],
    }),
    validator('param', v.object({ tokenid: v.string(), utxo: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          verbosity: v.pipe(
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
  .get(
    '/testnet/ntp1/transactioninfo/:txid',
    describeRoute({
      description: 'Returns detailed information regarding an NTP1 transaction.\n',
      operationId: 'testnet_getTransactionInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetTransactionInfoResponseSchema) } },
          description: 'An object represending this transaction',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Information On an NTP1 Transaction',
      tags: ['Testnet-NTP1'],
    }),
    validator('param', v.object({ txid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
