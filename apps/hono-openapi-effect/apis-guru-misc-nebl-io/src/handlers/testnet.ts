import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetFaucetResponseSchema)),
            },
          },
          description: 'Object containing the transaction ID of the withdrawal.',
        },
      },
      summary: 'Withdraws testnet NEBL to the specified address',
      tags: ['Testnet-Faucet'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String,
          amount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAddressResponseSchema)),
            },
          },
          description: 'Object containing address info',
        },
      },
      summary: 'Returns address object',
      tags: ['Testnet-Insight'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/balance',
    describeRoute({
      description: 'Returns NEBL address balance in satoshis',
      operationId: 'testnet_getAddressBalance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAddressBalanceResponseSchema)),
            },
          },
          description: 'Address balance',
        },
      },
      summary: 'Returns address balance in sats',
      tags: ['Testnet-Insight'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAddressTotalReceivedResponseSchema)),
            },
          },
          description: 'Total received by address',
        },
      },
      summary: 'Returns total received by address in sats',
      tags: ['Testnet-Insight'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/totalSent',
    describeRoute({
      description: 'Returns total NEBL sent by address in satoshis',
      operationId: 'testnet_getAddressTotalSent',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAddressTotalSentResponseSchema)),
            },
          },
          description: 'Total sent by address',
        },
      },
      summary: 'Returns total sent by address in sats',
      tags: ['Testnet-Insight'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetAddressUnconfirmedBalanceResponseSchema),
              ),
            },
          },
          description: 'Address unconfirmed balance',
        },
      },
      summary: 'Returns address unconfirmed balance in sats',
      tags: ['Testnet-Insight'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/utxo',
    describeRoute({
      description: 'Returns information on each Unspent Transaction Output contained at an address',
      operationId: 'testnet_getAddressUtxos',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAddressUtxosResponseSchema)),
            },
          },
          description: 'UTXOs at an address',
        },
      },
      summary: 'Returns all UTXOs at a given address',
      tags: ['Testnet-Insight'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/block-index/:blockindex',
    describeRoute({
      description: 'Returns the block hash of a block at a given block index',
      operationId: 'testnet_getBlockIndex',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBlockIndexResponseSchema)),
            },
          },
          description: 'Object containing block hash',
        },
      },
      summary: 'Returns block hash of block',
      tags: ['Testnet-Insight'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blockindex: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBlockResponseSchema)),
            },
          },
          description: 'Object containing all information on a blockchain block',
        },
      },
      summary: 'Returns information regarding a Neblio block',
      tags: ['Testnet-Insight'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ blockhash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/rawtx/:txid',
    describeRoute({
      description: 'Returns raw transaction hex representing a NEBL transaction',
      operationId: 'testnet_getRawTx',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetRawTxResponseSchema)),
            },
          },
          description: 'Object containing raw hex of transaction',
        },
      },
      summary: 'Returns raw transaction hex',
      tags: ['Testnet-Insight'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetStatusResponseSchema)),
            },
          },
          description: 'Function Response',
        },
      },
      summary: 'Utility API for calling several blockchain node functions',
      tags: ['Testnet-Insight'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/sync',
    describeRoute({
      description: "Returns information on the node's sync progress",
      operationId: 'testnet_getSync',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSyncResponseSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BroadcastTxResponseSchema)),
            },
          },
          description: 'An object containing the TXID if the broadcast was successful',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Broadcasts a signed raw transaction to the network (not NTP1 specific)',
      tags: ['Testnet-Insight'],
    }),
    validator('json', Schema.toStandardSchemaV1(SendTxRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/tx/:txid',
    describeRoute({
      description: 'Returns NEBL transaction object representing a NEBL transaction',
      operationId: 'testnet_getTx',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTxResponseSchema)),
            },
          },
          description: 'Object containing transaction info',
        },
      },
      summary: 'Returns transaction object',
      tags: ['Testnet-Insight'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/txs',
    describeRoute({
      description: 'Returns all transactions by block or address',
      operationId: 'testnet_getTxs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTxsResponseSchema)),
            },
          },
          description: 'List of transactions',
        },
      },
      summary: 'Get transactions by block or address',
      tags: ['Testnet-Insight'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(Schema.String),
          block: Schema.optionalKey(Schema.String),
          pageNum: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAddressInfoResponseSchema)),
            },
          },
          description: 'An object with an array of UTXOs for this address',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Information On a Neblio Address',
      tags: ['Testnet-NTP1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BroadcastTxResponseSchema)),
            },
          },
          description: 'An object containing the TXID if the broadcast was successful',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Broadcasts a signed raw transaction to the network',
      tags: ['Testnet-NTP1'],
    }),
    validator('json', Schema.toStandardSchemaV1(BroadcastTxRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BurnTokenResponseSchema)),
            },
          },
          description: 'An object representing the tx to burn the token',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Builds a transaction that burns an NTP1 Token',
      tags: ['Testnet-NTP1'],
    }),
    validator('json', Schema.toStandardSchemaV1(BurnTokenRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IssueTokenResponseSchema)),
            },
          },
          description: 'An object representing the token created',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Builds a transaction that issues a new NTP1 Token',
      tags: ['Testnet-NTP1'],
    }),
    validator('json', Schema.toStandardSchemaV1(IssueTokenRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SendTokenResponseSchema)),
            },
          },
          description: 'An object representing the tx to send the token',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Builds a transaction that sends an NTP1 Token',
      tags: ['Testnet-NTP1'],
    }),
    validator('json', Schema.toStandardSchemaV1(SendTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/stakeholders/:tokenid',
    describeRoute({
      description: 'Returns the the the addresses holding a token and how many tokens are held\n',
      operationId: 'testnet_getTokenHolders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTokenHoldersResponseSchema)),
            },
          },
          description: 'An object containing all of the addresses holding a token',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Get Addresses Holding a Token',
      tags: ['Testnet-NTP1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTokenIdResponseSchema)),
            },
          },
          description:
            'Object containing the token symbol and ID, if token symbol does not exist on network, empty object is returned.',
        },
      },
      summary: 'Returns the tokenId representing a token',
      tags: ['Testnet-NTP1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokensymbol: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid',
    describeRoute({
      description: 'Returns the metadata associated with a token.\n',
      operationId: 'testnet_getTokenMetadata',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTokenMetadataResponseSchema)),
            },
          },
          description: 'An object containing the metadata of a token',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Get Metadata of Token',
      tags: ['Testnet-NTP1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verbosity: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTokenMetadataResponseSchema)),
            },
          },
          description: 'An object containing the metadata of a token for a UTXO',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Get UTXO Metadata of Token',
      tags: ['Testnet-NTP1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String, utxo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verbosity: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTransactionInfoResponseSchema)),
            },
          },
          description: 'An object represending this transaction',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Information On an NTP1 Transaction',
      tags: ['Testnet-NTP1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
