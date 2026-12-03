import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const insHandler = new Hono()
  .get(
    '/ins/addr/:address',
    describeRoute({
      description: 'Returns NEBL address object containing information on a specific address',
      operationId: 'getAddress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetAddressResponseSchema)) },
          },
          description: 'Object containing address info',
        },
      },
      summary: 'Returns address object',
      tags: ['Insight'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ address: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/balance',
    describeRoute({
      description: 'Returns NEBL address balance in satoshis',
      operationId: 'getAddressBalance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAddressBalanceResponseSchema)),
            },
          },
          description: 'Address balance',
        },
      },
      summary: 'Returns address balance in sats',
      tags: ['Insight'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ address: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAddressTotalReceivedResponseSchema)),
            },
          },
          description: 'Total received by address',
        },
      },
      summary: 'Returns total received by address in sats',
      tags: ['Insight'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ address: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/totalSent',
    describeRoute({
      description: 'Returns total NEBL sent by address in satoshis',
      operationId: 'getAddressTotalSent',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAddressTotalSentResponseSchema)),
            },
          },
          description: 'Total sent by address',
        },
      },
      summary: 'Returns total sent by address in sats',
      tags: ['Insight'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ address: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAddressUnconfirmedBalanceResponseSchema)),
            },
          },
          description: 'Address unconfirmed balance',
        },
      },
      summary: 'Returns address unconfirmed balance in sats',
      tags: ['Insight'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ address: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/utxo',
    describeRoute({
      description: 'Returns information on each Unspent Transaction Output contained at an address',
      operationId: 'getAddressUtxos',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAddressUtxosResponseSchema)),
            },
          },
          description: 'UTXOs at an address',
        },
      },
      summary: 'Returns all UTXOs at a given address',
      tags: ['Insight'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ address: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/block-index/:blockindex',
    describeRoute({
      description: 'Returns the block hash of a block at a given block index',
      operationId: 'getBlockIndex',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetBlockIndexResponseSchema)),
            },
          },
          description: 'Object containing block hash',
        },
      },
      summary: 'Returns block hash of block',
      tags: ['Insight'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          blockindex: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetBlockResponseSchema)) },
          },
          description: 'Object containing all information on a blockchain block',
        },
      },
      summary: 'Returns information regarding a Neblio block',
      tags: ['Insight'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ blockhash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/rawtx/:txid',
    describeRoute({
      description: 'Returns raw transaction hex representing a NEBL transaction',
      operationId: 'getRawTx',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetRawTxResponseSchema)) },
          },
          description: 'Object containing raw hex of transaction',
        },
      },
      summary: 'Returns raw transaction hex',
      tags: ['Insight'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ txid: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetStatusResponseSchema)) },
          },
          description: 'Function Response',
        },
      },
      summary: 'Utility API for calling several blockchain node functions',
      tags: ['Insight'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ q: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/sync',
    describeRoute({
      description: "Returns information on the node's sync progress",
      operationId: 'getSync',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetSyncResponseSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BroadcastTxResponseSchema)) },
          },
          description: 'An object containing the TXID if the broadcast was successful',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Broadcasts a signed raw transaction to the network (not NTP1 specific)',
      tags: ['Insight'],
    }),
    validator('json', toStandardSchemaV1(SendTxRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/tx/:txid',
    describeRoute({
      description: 'Returns NEBL transaction object representing a NEBL transaction',
      operationId: 'getTx',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetTxResponseSchema)) },
          },
          description: 'Object containing transaction info',
        },
      },
      summary: 'Returns transaction object',
      tags: ['Insight'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ txid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/txs',
    describeRoute({
      description: 'Returns all transactions by block or address',
      operationId: 'getTxs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetTxsResponseSchema)) },
          },
          description: 'List of transactions',
        },
      },
      summary: 'Get transactions by block or address',
      tags: ['Insight'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          address: Type.Optional(Type.String()),
          block: Type.Optional(Type.String()),
          pageNum: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
