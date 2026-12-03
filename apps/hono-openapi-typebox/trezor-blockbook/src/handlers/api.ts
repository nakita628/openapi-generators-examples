import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LegacyObjectSchema,
  BlockHashResponseSchema,
  ResultStringResponseSchema,
  SendTransactionResponseSchema,
  TxSchema,
  FeeStatsSchema,
  ContractInfoResultSchema,
  AddressSchema,
  UtxoSchema,
  BalanceHistorySchema,
  BlockSchema,
  BlockRawSchema,
  BlockFiltersSchema,
  SystemInfoSchema,
  FiatTickerSchema,
  AvailableVsCurrenciesSchema,
  ErrorResponse,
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

export const apiHandler = new Hono()
  .get(
    '/api/status',
    describeRoute({
      tags: ['Status'],
      operationId: 'getStatus',
      summary: 'Get Blockbook and backend status.',
      description:
        'Returns Blockbook sync state and connected backend metadata.\n\nLoad estimate: Low; constant-size status metadata.',
      responses: {
        '200': {
          description: 'Current Blockbook and backend status.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SystemInfoSchema)),
              examples: { status: { $ref: '#/components/examples/Status' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/',
    describeRoute({
      tags: ['Status'],
      operationId: 'getApiIndexStatus',
      summary: 'Get status from the API index handler.',
      description:
        'Alias served by the same handler as /api/status on full public\ninterfaces.\n\nLoad estimate: Low; constant-size status metadata.',
      responses: {
        '200': {
          description: 'Current Blockbook and backend status.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SystemInfoSchema)),
              examples: { status: { $ref: '#/components/examples/Status' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/block-index/:height',
    describeRoute({
      tags: ['Blocks'],
      operationId: 'getBlockHashByHeight',
      summary: 'Get a block hash by height.',
      description:
        'Returns the block hash for a height on the backend main chain.\nBlockbook follows the backend main chain; after a rollback or reorg,\nheight lookups resolve to the current main-chain block.\n\nLoad estimate: Low; indexed height-to-hash lookup.',
      responses: {
        '200': {
          description: 'Block hash at the requested height.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlockHashResponseSchema)),
              examples: { blockHash: { $ref: '#/components/examples/BlockHash' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          height: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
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
    '/api/v2/block/:blockId',
    describeRoute({
      tags: ['Blocks'],
      operationId: 'getBlock',
      summary: 'Get a block by height or hash.',
      description:
        'Returns block information with paged transactions. When full\ntransaction details are unavailable, the response can contain only\ntransaction ids.\n\nBlockbook follows the backend main chain. Height lookups always return\nthe current main-chain block. Hash lookups can return a block from\nanother fork only if the backend still keeps it.\n\nLoad estimate: Medium; grows mainly with block transaction count and\nrequested page.',
      responses: {
        '200': {
          description: 'Block details.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlockSchema)),
              examples: { block: { $ref: '#/components/examples/Block' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ blockId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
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
    '/api/v2/rawblock/:blockId',
    describeRoute({
      tags: ['Blocks'],
      operationId: 'getRawBlock',
      summary: 'Get raw block hex.',
      description:
        'Returns raw serialized block data.\n\nLoad estimate: High for large blocks; payload size grows with the raw\nblock size.',
      responses: {
        '200': {
          description: 'Raw block data.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlockRawSchema)),
              examples: { rawBlock: { $ref: '#/components/examples/RawBlock' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ blockId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/block-filters/',
    describeRoute({
      tags: ['Blocks'],
      operationId: 'getBlockFilters',
      summary: 'Get compact block filters.',
      description:
        'Returns compact block filters for the script type configured on this\nBlockbook instance. Provide either lastN or a from/to range. When to is\nomitted for a range, the current best height is used.\n\nLoad estimate: High for wide ranges; work and payload grow linearly\nwith the number of requested filters.',
      responses: {
        '200': {
          description: 'Block filters keyed by block height.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlockFiltersSchema)),
              examples: { blockFilters: { $ref: '#/components/examples/BlockFilters' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scriptType: Type.String(),
          lastN: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          to: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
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
    '/api/v2/tx/:txid',
    describeRoute({
      tags: ['Transactions'],
      operationId: 'getTransaction',
      summary: 'Get a normalized transaction.',
      description:
        'Returns normalized transaction data with the same general structure for\nall supported coins. Coin-specific fields that do not fit the common\nshape are omitted here; use getTransactionSpecific for backend-native\nJSON.\n\nBitcoin-like confirmed transactions include blockHash, confirmations,\nblockTime, size/vsize, value/valueIn, fees, and hex. Unconfirmed\ntransactions can include confirmationETABlocks and\nconfirmationETASeconds.\n\nEthereum-like transactions have one vin and one vout, tokenTransfers,\nethereumSpecific execution data, and optional addressAliases. Parsed\ninput data is included when the 4byte signature can be resolved.\n\nFor mined transactions, blockTime is the block timestamp. For mempool\ntransactions, blockTime is when this Blockbook instance first learned\nabout the transaction and can differ between instances.\n\nLoad estimate: Medium; grows with inputs, outputs, token transfers,\naddress aliases, and spending=true extra lookups.',
      responses: {
        '200': {
          description: 'Normalized transaction.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TxSchema)),
              examples: {
                bitcoinConfirmed: { $ref: '#/components/examples/BitcoinTransactionConfirmed' },
                bitcoinUnconfirmed: { $ref: '#/components/examples/BitcoinTransactionUnconfirmed' },
                ethereum: { $ref: '#/components/examples/EthereumTransaction' },
              },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ txid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          spending: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tx-specific/:txid',
    describeRoute({
      tags: ['Transactions'],
      operationId: 'getTransactionSpecific',
      summary: 'Get blockchain-specific transaction JSON.',
      description:
        'Returns transaction data in the exact backend-specific format. Use this\nwhen a chain exposes fields that are intentionally absent from the\nnormalized Tx schema.\n\nLoad estimate: Medium; payload size depends on chain-specific fields\nand transaction complexity.',
      responses: {
        '200': {
          description: 'Chain-specific transaction payload.',
          content: {
            'application/json': {
              schema: { description: 'Arbitrary chain-specific transaction payload.' },
              examples: {
                transactionSpecific: { $ref: '#/components/examples/TransactionSpecific' },
              },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ txid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rawtx/:txid',
    describeRoute({
      tags: ['Transactions'],
      operationId: 'getRawTransaction',
      summary: 'Get raw transaction hex.',
      description:
        'Unversioned public endpoint exposed by Blockbook for raw transaction\ndata.\n\nLoad estimate: Medium; payload size grows with raw transaction size.',
      responses: {
        '200': {
          description: 'Raw transaction hex as a JSON string.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.String())),
              examples: { rawTransaction: { $ref: '#/components/examples/RawTransaction' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ txid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/sendtx/:hex',
    describeRoute({
      tags: ['Transactions'],
      operationId: 'sendTransactionByGet',
      summary: 'Broadcast a raw transaction using the path.',
      description:
        'Broadcasts hex-encoded raw transaction data. Prefer POST for large\npayloads.\n\nLoad estimate: High; validates and forwards to the backend, with cost\ngrowing with transaction size and backend mempool policy checks.',
      responses: {
        '200': {
          description: 'Broadcast result.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SendTransactionResponseSchema)),
              examples: { broadcast: { $ref: '#/components/examples/SendTransaction' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ hex: Type.String({ pattern: '^[0-9a-fA-F]+$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/sendtx/',
    describeRoute({
      tags: ['Transactions'],
      operationId: 'sendTransactionByPost',
      summary: 'Broadcast a raw transaction using the request body.',
      description:
        'Broadcasts hex-encoded raw transaction data from the request body. The\ntrailing slash is mandatory in the Blockbook handler. POST bodies are\nlimited to 8 MiB.\n\nLoad estimate: High; validates and forwards to the backend, with cost\ngrowing with transaction size and backend mempool policy checks.',
      responses: {
        '200': {
          description: 'Broadcast result.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SendTransactionResponseSchema)),
              examples: { broadcast: { $ref: '#/components/examples/SendTransaction' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/address/:address',
    describeRoute({
      tags: ['Accounts'],
      operationId: 'getAddress',
      summary: 'Get address/account details.',
      description:
        'Returns balances and transactions of an address. Transactions are\nsorted by block height with newest blocks first. Response size is\ncontrolled by the details parameter.\n\nAt details=basic, mempool transactions are not aggregated:\nunconfirmedBalance, unconfirmedSending, and unconfirmedReceiving are\nomitted, and unconfirmedTxs reports the raw mempool index size for the\naddress.\n\nFor Bitcoin-type coins, immatureBalance is the part of balance held in\ncoinbase outputs that cannot be spent yet; it is omitted when zero.\n\nLoad estimate: Variable; basic is low, token/tokenBalances and\ntxids/txslight are medium, and txs can be high as it grows with\npageSize, transactions, token rows, filters, and protocol enrichment.',
      responses: {
        '200': {
          description: 'Address/account details.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddressSchema)),
              examples: {
                bitcoinTxids: { $ref: '#/components/examples/BitcoinAddressTxids' },
                ethereumTokenBalances: {
                  $ref: '#/components/examples/EthereumAddressTokenBalances',
                },
              },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ address: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          to: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          details: Type.Optional(
            Type.Union(
              [
                Type.Literal('basic'),
                Type.Literal('tokens'),
                Type.Literal('tokenBalances'),
                Type.Literal('txids'),
                Type.Literal('txslight'),
                Type.Literal('txs'),
              ],
              { default: 'txids' },
            ),
          ),
          filter: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('inputs'), Type.Literal('outputs')]),
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ]),
          ),
          contract: Type.Optional(Type.String()),
          protocols: Type.Optional(Type.Array(Type.String({ examples: ['erc4626'] }))),
          secondary: Type.Optional(Type.String({ examples: ['usd'] })),
          confirmedNonce: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/xpub/:xpub',
    describeRoute({
      tags: ['Accounts'],
      operationId: 'getXpub',
      summary: 'Get XPUB or descriptor account details.',
      description:
        "Returns balances and transactions of an XPUB or output descriptor for\nBitcoin-type coins. Transactions are sorted by block height with newest\nblocks first. URL-encode descriptors before placing them after /xpub/.\n\nBlockbook expects XPUBs at level 3 of the derivation path, for example\nm/purpose'/coin_type'/account'. It derives the remaining\nchange/address_index path. The BIP scheme is inferred from the XPUB\nprefix; unknown prefixes default to BIP44.\n\nSupported descriptors are pkh(xpub), sh(wpkh(xpub)), wpkh(xpub), and\ntr(xpub). Descriptors can include origin paths and change selectors\nsuch as <0;1> or {0,1}; when change is omitted, Blockbook defaults to\n<0;1>.\n\nimmatureBalance reports the part of balance held in coinbase outputs\nthat cannot be spent yet; it is omitted when zero.\n\nNote: usedTokens always reports the total number of used addresses for\nthe XPUB, regardless of the tokens query filter.\n\nLoad estimate: High for broad accounts; grows with derived addresses,\ngap, used address count, pageSize, transaction history, token rows, and\nprotocol enrichment.",
      responses: {
        '200': {
          description: 'XPUB/descriptor account details.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddressSchema)),
              examples: { xpub: { $ref: '#/components/examples/XpubAddress' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ xpub: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          to: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          details: Type.Optional(
            Type.Union(
              [
                Type.Literal('basic'),
                Type.Literal('tokens'),
                Type.Literal('tokenBalances'),
                Type.Literal('txids'),
                Type.Literal('txslight'),
                Type.Literal('txs'),
              ],
              { default: 'txids' },
            ),
          ),
          tokens: Type.Optional(
            Type.Union([Type.Literal('nonzero'), Type.Literal('used'), Type.Literal('derived')], {
              default: 'nonzero',
            }),
          ),
          filter: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('inputs'), Type.Literal('outputs')]),
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ]),
          ),
          contract: Type.Optional(Type.String()),
          protocols: Type.Optional(Type.Array(Type.String({ examples: ['erc4626'] }))),
          secondary: Type.Optional(Type.String({ examples: ['usd'] })),
          gap: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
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
    '/api/v2/utxo/:descriptor',
    describeRoute({
      tags: ['Accounts'],
      operationId: 'getUtxo',
      summary: 'Get UTXOs for an address, XPUB, or descriptor.',
      description:
        'Returns unspent outputs for an address, XPUB, or descriptor on\nBitcoin-type coins. By default both confirmed and unconfirmed UTXOs are\nreturned; confirmed=true filters out unconfirmed entries. Results are\nsorted by block height with newest entries first.\n\nUnconfirmed UTXOs omit height, have confirmations set to 0, and can\ninclude lockTime. XPUB and descriptor UTXOs also include address and\nderivation path when available. Coinbase UTXOs include coinbase=true\nonly up to the coinbase confirmation limit, currently 100 blocks.\n\nLoad estimate: Variable; address lookups are usually medium, while\nXPUB/descriptor lookups grow with gap, derived addresses, and UTXO\ncount.',
      responses: {
        '200': {
          description: 'UTXO list.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UtxoSchema))),
              examples: { utxos: { $ref: '#/components/examples/UtxoList' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ descriptor: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          confirmed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          gap: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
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
    '/api/v2/balancehistory/:descriptor',
    describeRoute({
      tags: ['Accounts'],
      operationId: 'getBalanceHistory',
      summary: 'Get account balance history.',
      description:
        'Returns balance history points for an address, XPUB, or descriptor.\nfrom and to are Unix timestamps. groupBy is an aggregation interval in\nseconds and defaults to 3600. When fiatcurrency is omitted, rates can\ncontain all available currencies. sentToSelf is the amount sent from an\naddress to itself or within addresses of the same XPUB.\n\nLoad estimate: High; grows with account transaction history, time span,\ngrouping cardinality, fiat rate lookups, and XPUB/descriptor gap.',
      responses: {
        '200': {
          description: 'Balance history points.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BalanceHistorySchema))),
              examples: {
                allRates: { $ref: '#/components/examples/BalanceHistoryAllRates' },
                usd: { $ref: '#/components/examples/BalanceHistoryUsd' },
                grouped: { $ref: '#/components/examples/BalanceHistoryGrouped' },
              },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ descriptor: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fiatcurrency: Type.Optional(Type.String({ examples: ['usd'] })),
          groupBy: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          gap: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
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
    '/api/v2/contract/:contract',
    describeRoute({
      tags: ['Contracts'],
      operationId: 'getContractInfo',
      summary: 'Get contract metadata.',
      description:
        "Returns indexed token/contract metadata and optional current protocol\nenrichments such as ERC4626.\n\nblockHeight reflects the indexer's best block at request time.\nERC4626 fields under protocols.erc4626 are fetched through JSON-RPC\ncalls pinned to that exact blockHeight, so the ERC4626 values are a\nconsistent snapshot. If a vault is detected but the underlying asset\nmetadata cannot be resolved, protocols.erc4626 contains error and omits\nasset; callers must not derive fiat rates or human-unit exchange rates\nfrom such a partial response.\n\nLoad estimate: Medium; indexed metadata is cheap, but optional protocol\nenrichment can add backend RPC calls and token metadata lookups.",
      responses: {
        '200': {
          description: 'Contract metadata.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContractInfoResultSchema)),
              examples: { contract: { $ref: '#/components/examples/ContractInfo' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ contract: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          currency: Type.Optional(Type.String({ examples: ['usd'] })),
          protocols: Type.Optional(Type.Array(Type.String({ examples: ['erc4626'] }))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/estimatefee/:blocks',
    describeRoute({
      tags: ['Fees'],
      operationId: 'estimateFee',
      summary: 'Estimate a fee target.',
      description:
        'Returns backend fee estimation for the requested confirmation target.\n\nLoad estimate: Low; a small backend fee estimate lookup.',
      responses: {
        '200': {
          description: 'Decimal fee estimate in chain base currency.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResultStringResponseSchema)),
              examples: { estimateFee: { $ref: '#/components/examples/EstimateFee' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          blocks: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          conservative: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/feestats/:blockId',
    describeRoute({
      tags: ['Fees'],
      operationId: 'getFeeStats',
      summary: 'Get fee statistics for a block.',
      description:
        'Returns fee statistics for transactions in one block.\n\nLoad estimate: Medium to high; grows with the number of transactions\nin the requested block.',
      responses: {
        '200': {
          description: 'Fee statistics.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FeeStatsSchema)),
              examples: { feeStats: { $ref: '#/components/examples/FeeStats' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ blockId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickers/',
    describeRoute({
      tags: ['Fiat'],
      operationId: 'getFiatTicker',
      summary: 'Get current or historical fiat rates.',
      description:
        'Returns currency rates for the requested currency and date. If a rate\nis unavailable for the exact timestamp, the closest available rate can\nbe returned. Responses include the actual rate timestamp. Without a\ncurrency parameter, all available currencies can be returned. A rate of\n-1 marks an unavailable or invalid currency for that timestamp.\n\nLoad estimate: Low to medium; specific currency lookups are cheap,\nwhile omitted currency and token lookups increase response size.',
      responses: {
        '200': {
          description: 'Fiat rate ticker.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FiatTickerSchema)),
              examples: {
                allRates: { $ref: '#/components/examples/FiatTickerAll' },
                usd: { $ref: '#/components/examples/FiatTickerUsd' },
                unavailable: { $ref: '#/components/examples/FiatTickerUnavailable' },
              },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          currency: Type.Optional(Type.String({ examples: ['usd'] })),
          timestamp: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          block: Type.Optional(Type.String()),
          token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/multi-tickers/',
    describeRoute({
      tags: ['Fiat'],
      operationId: 'getFiatTickersForTimestamps',
      summary: 'Get fiat rates for multiple timestamps.',
      description:
        'Returns fiat rate tickers for a comma-separated list of Unix\ntimestamps.\n\nLoad estimate: Medium; work and payload grow linearly with timestamp\ncount, plus token/currency selection.',
      responses: {
        '200': {
          description: 'Fiat rate tickers.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FiatTickerSchema))),
              examples: { multiTickers: { $ref: '#/components/examples/MultiTickers' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.String({
            pattern: '^[0-9]+(,[0-9]+)*$',
            examples: ['1710000000,1720000000'],
          }),
          currency: Type.Optional(Type.String({ examples: ['usd'] })),
          token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickers-list/',
    describeRoute({
      tags: ['Fiat'],
      operationId: 'getFiatTickersList',
      summary: 'Get currencies available for a timestamp.',
      description:
        'Returns available secondary currencies for a date together with the\nactual rate timestamp.\n\nLoad estimate: Low to medium; token lookups and wide currency lists\nincrease response size.',
      responses: {
        '200': {
          description: 'Available currencies.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AvailableVsCurrenciesSchema)),
              examples: { tickersList: { $ref: '#/components/examples/TickersList' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/block-index/:height',
    describeRoute({
      tags: ['Legacy'],
      operationId: 'getLegacyBlockHashByHeight',
      summary: 'Legacy get block hash by height.',
      description:
        'Bitcore Insight-compatible V1 route for Bitcoin-type coins.\n\nLoad estimate: Low; indexed height-to-hash lookup.',
      responses: {
        '200': {
          description: 'Block hash at the requested height.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlockHashResponseSchema)),
              examples: { blockHash: { $ref: '#/components/examples/BlockHash' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          height: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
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
    '/api/v1/tx/:txid',
    describeRoute({
      tags: ['Legacy'],
      operationId: 'getLegacyTransaction',
      summary: 'Legacy get transaction.',
      description:
        'Bitcore Insight-compatible V1 transaction shape for Bitcoin-type\ncoins.\n\nLoad estimate: Medium; grows with inputs, outputs, scripts, and raw\ntransaction size.',
      responses: {
        '200': {
          description: 'Legacy transaction payload.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyObjectSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ txid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/address/:address',
    describeRoute({
      tags: ['Legacy'],
      operationId: 'getLegacyAddress',
      summary: 'Legacy get address.',
      description:
        'Bitcore Insight-compatible V1 address shape for Bitcoin-type coins.\n\nLoad estimate: Variable; grows with address transaction count and\nlegacy response expansion.',
      responses: {
        '200': {
          description: 'Legacy address payload.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyObjectSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ address: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/utxo/:address',
    describeRoute({
      tags: ['Legacy'],
      operationId: 'getLegacyUtxo',
      summary: 'Legacy get address UTXOs.',
      description:
        'Bitcore Insight-compatible V1 UTXO list for Bitcoin-type coins.\n\nLoad estimate: Medium; grows with the number of unspent outputs.',
      responses: {
        '200': {
          description: 'Legacy UTXO list.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LegacyObjectSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ address: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/block/:blockId',
    describeRoute({
      tags: ['Legacy'],
      operationId: 'getLegacyBlock',
      summary: 'Legacy get block by height or hash.',
      description:
        'Bitcore Insight-compatible V1 block shape for Bitcoin-type coins.\n\nLoad estimate: Medium to high; grows with block transaction count and\nlegacy payload size.',
      responses: {
        '200': {
          description: 'Legacy block payload.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyObjectSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ blockId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/estimatefee/:blocks',
    describeRoute({
      tags: ['Legacy'],
      operationId: 'estimateLegacyFee',
      summary: 'Legacy estimate fee target.',
      description:
        'Bitcore Insight-compatible V1 fee estimate for Bitcoin-type coins.\n\nLoad estimate: Low; a small backend fee estimate lookup.',
      responses: {
        '200': {
          description: 'Decimal fee estimate in chain base currency.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResultStringResponseSchema)),
              examples: { estimateFee: { $ref: '#/components/examples/EstimateFee' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          blocks: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/api/v1/sendtx/:hex',
    describeRoute({
      tags: ['Legacy'],
      operationId: 'sendLegacyTransactionByGet',
      summary: 'Legacy broadcast transaction using the path.',
      description:
        'Bitcore Insight-compatible V1 broadcast route for Bitcoin-type coins.\n\nLoad estimate: High; validates and forwards to the backend, with cost\ngrowing with transaction size and backend mempool policy checks.',
      responses: {
        '200': {
          description: 'Broadcast result.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SendTransactionResponseSchema)),
              examples: { broadcast: { $ref: '#/components/examples/SendTransaction' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ hex: Type.String({ pattern: '^[0-9a-fA-F]+$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sendtx/',
    describeRoute({
      tags: ['Legacy'],
      operationId: 'sendLegacyTransactionByPost',
      summary: 'Legacy broadcast transaction using the request body.',
      description:
        'Bitcore Insight-compatible V1 broadcast route for Bitcoin-type coins.\n\nLoad estimate: High; validates and forwards to the backend, with cost\ngrowing with transaction size and backend mempool policy checks.',
      responses: {
        '200': {
          description: 'Broadcast result.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SendTransactionResponseSchema)),
              examples: { broadcast: { $ref: '#/components/examples/SendTransaction' } },
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
