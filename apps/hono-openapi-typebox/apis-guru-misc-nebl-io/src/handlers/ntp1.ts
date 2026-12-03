import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  BroadcastTxRequestSchema,
  BroadcastTxResponseSchema,
  BurnTokenRequestSchema,
  BurnTokenResponseSchema,
  GetAddressInfoResponseSchema,
  GetTokenHoldersResponseSchema,
  GetTokenIdResponseSchema,
  GetTokenMetadataResponseSchema,
  GetTransactionInfoResponseSchema,
  IssueTokenRequestSchema,
  IssueTokenResponseSchema,
  SendTokenRequestSchema,
  SendTokenResponseSchema,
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

export const ntp1Handler = new Hono()
  .get(
    '/ntp1/addressinfo/:address',
    describeRoute({
      description: 'Returns both NEBL and NTP1 token UTXOs held at the given address.\n',
      operationId: 'getAddressInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAddressInfoResponseSchema)),
            },
          },
          description: 'An object with an array of UTXOs for this address',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Information On a Neblio Address',
      tags: ['NTP1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ address: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ntp1/broadcast',
    describeRoute({
      description:
        'Broadcasts a signed raw transaction to the network. If successful returns the txid of the broadcast trasnaction.\n',
      operationId: 'broadcastTx',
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
      summary: 'Broadcasts a signed raw transaction to the network',
      tags: ['NTP1'],
    }),
    validator('json', toStandardSchemaV1(BroadcastTxRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ntp1/burntoken',
    describeRoute({
      description:
        'Builds an unsigned raw transaction that burns an NTP1 token on the Neblio blockchain.\n',
      operationId: 'burnToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BurnTokenResponseSchema)) },
          },
          description: 'An object representing the tx to burn the token',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Builds a transaction that burns an NTP1 Token',
      tags: ['NTP1'],
    }),
    validator('json', toStandardSchemaV1(BurnTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ntp1/issue',
    describeRoute({
      description:
        'Builds an unsigned raw transaction that issues a new NTP1 token on the Neblio blockchain.\n',
      operationId: 'issueToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IssueTokenResponseSchema)) },
          },
          description: 'An object representing the token created',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Builds a transaction that issues a new NTP1 Token',
      tags: ['NTP1'],
    }),
    validator('json', toStandardSchemaV1(IssueTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ntp1/sendtoken',
    describeRoute({
      description:
        'Builds an unsigned raw transaction that sends an NTP1 token on the Neblio blockchain.\n',
      operationId: 'sendToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SendTokenResponseSchema)) },
          },
          description: 'An object representing the tx to send the token',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Builds a transaction that sends an NTP1 Token',
      tags: ['NTP1'],
    }),
    validator('json', toStandardSchemaV1(SendTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ntp1/stakeholders/:tokenid',
    describeRoute({
      description: 'Returns the the the addresses holding a token and how many tokens are held\n',
      operationId: 'getTokenHolders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetTokenHoldersResponseSchema)),
            },
          },
          description: 'An object containing all of the addresses holding a token',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Get Addresses Holding a Token',
      tags: ['NTP1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tokenid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ntp1/tokenid/:tokensymbol',
    describeRoute({
      description:
        'Translates a token symbol to a tokenId if a token exists with that symbol on the network\n',
      operationId: 'getTokenId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetTokenIdResponseSchema)) },
          },
          description:
            'Object containing the token symbol and ID, if token symbol does not exist on network, empty object is returned.',
        },
      },
      summary: 'Returns the tokenId representing a token',
      tags: ['NTP1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tokensymbol: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ntp1/tokenmetadata/:tokenid',
    describeRoute({
      description: 'Returns the metadata associated with a token.\n',
      operationId: 'getTokenMetadata',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetTokenMetadataResponseSchema)),
            },
          },
          description: 'An object containing the metadata of a token',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Get Metadata of Token',
      tags: ['NTP1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tokenid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          verbosity: Type.Optional(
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
  .get(
    '/ntp1/tokenmetadata/:tokenid/:utxo',
    describeRoute({
      description:
        'Returns the metadata associated with a token for that specific utxo instead of the issuance transaction.\n',
      operationId: 'getTokenMetadataOfUtxo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetTokenMetadataResponseSchema)),
            },
          },
          description: 'An object containing the metadata of a token for a UTXO',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Get UTXO Metadata of Token',
      tags: ['NTP1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tokenid: Type.String(), utxo: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          verbosity: Type.Optional(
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
  .get(
    '/ntp1/transactioninfo/:txid',
    describeRoute({
      description: 'Returns detailed information regarding an NTP1 transaction.\n',
      operationId: 'getTransactionInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetTransactionInfoResponseSchema)),
            },
          },
          description: 'An object represending this transaction',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Information On an NTP1 Transaction',
      tags: ['NTP1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ txid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
