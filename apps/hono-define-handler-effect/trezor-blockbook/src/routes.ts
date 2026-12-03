import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const LegacyObjectSchema = Schema.Unknown.annotate({
  description: 'Legacy Bitcore Insight-compatible payload. Use API V2 for stable typed schemas.',
})

export type LegacyObject = Schema.Schema.Type<typeof LegacyObjectSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.String.annotate({ description: 'Human-readable error message.' }),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const AmountStringSchema = Schema.String.check(Schema.isPattern(/^-?[0-9]+$/)).annotate({
  description: 'Integer amount in the lowest chain denomination, encoded as a string.',
  jsonSchemaExamples: ['100000000', '17177839694340'],
})

export type AmountString = Schema.Schema.Type<typeof AmountStringSchema>

export const TokenStandardSchema = Schema.Literals([
  '',
  'XPUBAddress',
  'ERC20',
  'ERC721',
  'ERC1155',
  'BEP20',
  'BEP721',
  'BEP1155',
  'TRC20',
  'TRC721',
  'TRC1155',
]).annotate({ description: 'Token standard name. Empty string means no token standard is known.' })

export type TokenStandard = Schema.Schema.Type<typeof TokenStandardSchema>

export const BlockHashResponseSchema = Schema.Struct({ blockHash: Schema.String })

export type BlockHashResponse = Schema.Schema.Type<typeof BlockHashResponseSchema>

export const ResultStringResponseSchema = Schema.Struct({
  result: Schema.String.annotate({
    description: 'Result string, usually a decimal amount in chain base currency.',
  }),
})

export type ResultStringResponse = Schema.Schema.Type<typeof ResultStringResponseSchema>

export const SendTransactionResponseSchema = Schema.Struct({
  result: Schema.String.annotate({ description: 'Broadcast transaction id/hash.' }),
})

export type SendTransactionResponse = Schema.Schema.Type<typeof SendTransactionResponseSchema>

export const AddressAliasSchema = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  Alias: Schema.optionalKey(Schema.String),
})

export type AddressAlias = Schema.Schema.Type<typeof AddressAliasSchema>

export const AddressAliasesSchema = Schema.Record(Schema.String, AddressAliasSchema)

export type AddressAliases = Schema.Schema.Type<typeof AddressAliasesSchema>

export const MultiTokenValueSchema = Schema.Struct({
  id: Schema.optionalKey(AmountStringSchema),
  value: Schema.optionalKey(AmountStringSchema),
})

export type MultiTokenValue = Schema.Schema.Type<typeof MultiTokenValueSchema>

export const TokenTransferSchema = Schema.Struct({
  type: TokenStandardSchema.annotate({ jsonSchemaDeprecated: true }),
  standard: TokenStandardSchema,
  from: Schema.String,
  to: Schema.String,
  contract: Schema.String,
  name: Schema.optionalKey(Schema.String),
  symbol: Schema.optionalKey(Schema.String),
  decimals: Schema.Number.check(Schema.isInt()),
  value: Schema.optionalKey(AmountStringSchema),
  multiTokenValues: Schema.optionalKey(Schema.Array(MultiTokenValueSchema)),
})

export type TokenTransfer = Schema.Schema.Type<typeof TokenTransferSchema>

export const VinSchema = Schema.Struct({
  txid: Schema.optionalKey(Schema.String),
  vout: Schema.optionalKey(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  n: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  addresses: Schema.optionalKey(Schema.Array(Schema.String)),
  isAddress: Schema.Boolean,
  isOwn: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(AmountStringSchema),
  hex: Schema.optionalKey(Schema.String),
  asm: Schema.optionalKey(Schema.String),
  coinbase: Schema.optionalKey(Schema.String),
})

export type Vin = Schema.Schema.Type<typeof VinSchema>

export const VoutSchema = Schema.Struct({
  value: Schema.optionalKey(AmountStringSchema),
  n: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  spent: Schema.optionalKey(Schema.Boolean),
  spentTxId: Schema.optionalKey(Schema.String),
  spentIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  spentHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hex: Schema.optionalKey(Schema.String),
  asm: Schema.optionalKey(Schema.String),
  addresses: Schema.Union([Schema.Array(Schema.String), Schema.Null]),
  isAddress: Schema.Boolean,
  isOwn: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.String),
})

export type Vout = Schema.Schema.Type<typeof VoutSchema>

export const EthereumInternalTransferSchema = Schema.Struct({
  type: Schema.Number.check(Schema.isInt()),
  from: Schema.String,
  to: Schema.String,
  value: Schema.optionalKey(AmountStringSchema),
})

export type EthereumInternalTransfer = Schema.Schema.Type<typeof EthereumInternalTransferSchema>

export const EthereumParsedInputParamSchema = Schema.Struct({
  type: Schema.String,
  values: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type EthereumParsedInputParam = Schema.Schema.Type<typeof EthereumParsedInputParamSchema>

export const EthereumParsedInputDataSchema = Schema.Struct({
  methodId: Schema.String.annotate({ description: 'First 4 bytes of the input data.' }),
  name: Schema.String.annotate({ description: 'Parsed function name when recognized.' }),
  function: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full function signature when recognized.' }),
  ),
  params: Schema.optionalKey(Schema.Array(EthereumParsedInputParamSchema)),
  parsedDataTruncated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when input data exceeded the parse-size budget and parameters were not decoded.',
    }),
  ),
})

export type EthereumParsedInputData = Schema.Schema.Type<typeof EthereumParsedInputDataSchema>

export const EthereumSpecificSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  createdContract: Schema.optionalKey(Schema.String),
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: '1 success, 0 failed, -1 pending.',
  }),
  error: Schema.optionalKey(Schema.String),
  nonce: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  gasLimit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  gasUsed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  gasPrice: Schema.optionalKey(AmountStringSchema),
  effectiveGasPrice: Schema.optionalKey(AmountStringSchema),
  maxPriorityFeePerGas: Schema.optionalKey(AmountStringSchema),
  maxFeePerGas: Schema.optionalKey(AmountStringSchema),
  baseFeePerGas: Schema.optionalKey(AmountStringSchema),
  l1Fee: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  l1FeeScalar: Schema.optionalKey(Schema.String),
  l1GasPrice: Schema.optionalKey(AmountStringSchema),
  l1GasUsed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  data: Schema.optionalKey(Schema.String),
  parsedData: Schema.optionalKey(EthereumParsedInputDataSchema),
  internalTransfers: Schema.optionalKey(Schema.Array(EthereumInternalTransferSchema)),
})

export type EthereumSpecific = Schema.Schema.Type<typeof EthereumSpecificSchema>

export const TxChainExtraDataSchema = Schema.Struct({
  payloadType: Schema.String.annotate({
    description: 'Discriminator for normalized chain-specific payloads, for example tron.',
  }),
  payload: Schema.optionalKey(Schema.Unknown),
})

export type TxChainExtraData = Schema.Schema.Type<typeof TxChainExtraDataSchema>

export const AccountChainExtraDataSchema = Schema.Struct({
  payloadType: Schema.String,
  payload: Schema.optionalKey(Schema.Unknown),
})

export type AccountChainExtraData = Schema.Schema.Type<typeof AccountChainExtraDataSchema>

export const TxSchema = Schema.Struct({
  txid: Schema.String,
  version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lockTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vin: Schema.Array(VinSchema),
  vout: Schema.Array(VoutSchema),
  blockHash: Schema.optionalKey(Schema.String),
  blockHeight: Schema.Number.check(Schema.isInt()).annotate({
    description: '-1 for unconfirmed transactions.',
  }),
  confirmations: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  confirmationETABlocks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  confirmationETASeconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  blockTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  value: Schema.optionalKey(AmountStringSchema),
  valueIn: Schema.optionalKey(AmountStringSchema),
  fees: Schema.optionalKey(AmountStringSchema),
  hex: Schema.optionalKey(Schema.String),
  rbf: Schema.optionalKey(Schema.Boolean),
  coinSpecificData: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Raw blockchain-specific transaction data.' }),
  ),
  chainExtraData: Schema.optionalKey(TxChainExtraDataSchema),
  tokenTransfers: Schema.optionalKey(Schema.Array(TokenTransferSchema)),
  ethereumSpecific: Schema.optionalKey(EthereumSpecificSchema),
  addressAliases: Schema.optionalKey(AddressAliasesSchema),
})

export type Tx = Schema.Schema.Type<typeof TxSchema>

export const FeeStatsSchema = Schema.Struct({
  txCount: Schema.Number.check(Schema.isInt()),
  totalFeesSat: Schema.optionalKey(AmountStringSchema),
  averageFeePerKb: Schema.Number,
  decilesFeePerKb: Schema.Array(Schema.Number),
})

export type FeeStats = Schema.Schema.Type<typeof FeeStatsSchema>

export const Erc4626TokenMetadataSchema = Schema.Struct({
  contract: Schema.String,
  name: Schema.optionalKey(Schema.String),
  symbol: Schema.optionalKey(Schema.String),
  decimals: Schema.Number.check(Schema.isInt()),
})

export type Erc4626TokenMetadata = Schema.Schema.Type<typeof Erc4626TokenMetadataSchema>

export const Erc4626TokenSchema = Schema.Struct({
  asset: Schema.optionalKey(Erc4626TokenMetadataSchema),
  share: Schema.optionalKey(Erc4626TokenMetadataSchema),
  totalAssets: Schema.optionalKey(AmountStringSchema),
  convertToAssets1Share: Schema.optionalKey(AmountStringSchema),
  convertToShares1Asset: Schema.optionalKey(AmountStringSchema),
  previewDeposit1Asset: Schema.optionalKey(AmountStringSchema),
  previewRedeem1Share: Schema.optionalKey(AmountStringSchema),
  error: Schema.optionalKey(Schema.String),
})

export type Erc4626Token = Schema.Schema.Type<typeof Erc4626TokenSchema>

export const ContractInfoProtocolsSchema = Schema.Struct({
  erc4626: Schema.optionalKey(Erc4626TokenSchema),
})

export type ContractInfoProtocols = Schema.Schema.Type<typeof ContractInfoProtocolsSchema>

export const ContractInfoRatesSchema = Schema.Struct({
  baseRate: Schema.optionalKey(Schema.Number),
  currency: Schema.optionalKey(Schema.String),
  secondaryRate: Schema.optionalKey(Schema.Number),
})

export type ContractInfoRates = Schema.Schema.Type<typeof ContractInfoRatesSchema>

export const ContractInfoResultSchema = Schema.Struct({
  type: TokenStandardSchema.annotate({ jsonSchemaDeprecated: true }),
  standard: TokenStandardSchema,
  contract: Schema.String,
  name: Schema.String,
  symbol: Schema.String,
  decimals: Schema.Number.check(Schema.isInt()),
  createdInBlock: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  destructedInBlock: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rates: Schema.optionalKey(ContractInfoRatesSchema),
  protocols: Schema.optionalKey(ContractInfoProtocolsSchema),
  blockHeight: Schema.Number.check(Schema.isInt()),
})

export type ContractInfoResult = Schema.Schema.Type<typeof ContractInfoResultSchema>

export const TokenSchema = Schema.Struct({
  type: TokenStandardSchema.annotate({ jsonSchemaDeprecated: true }),
  standard: TokenStandardSchema,
  name: Schema.String,
  path: Schema.optionalKey(Schema.String),
  contract: Schema.optionalKey(Schema.String),
  transfers: Schema.Number.check(Schema.isInt()),
  symbol: Schema.optionalKey(Schema.String),
  decimals: Schema.Number.check(Schema.isInt()),
  balance: Schema.optionalKey(AmountStringSchema),
  baseValue: Schema.optionalKey(Schema.Number),
  secondaryValue: Schema.optionalKey(Schema.Number),
  ids: Schema.optionalKey(Schema.Array(AmountStringSchema)),
  multiTokenValues: Schema.optionalKey(Schema.Array(MultiTokenValueSchema)),
  totalReceived: Schema.optionalKey(AmountStringSchema),
  totalSent: Schema.optionalKey(AmountStringSchema),
  protocols: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Indexed protocol identifiers such as erc4626.',
    }),
  ),
})

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const StakingPoolSchema = Schema.Struct({
  contract: Schema.String,
  name: Schema.String,
  pendingBalance: Schema.optionalKey(AmountStringSchema),
  pendingDepositedBalance: Schema.optionalKey(AmountStringSchema),
  depositedBalance: Schema.optionalKey(AmountStringSchema),
  withdrawTotalAmount: Schema.optionalKey(AmountStringSchema),
  claimableAmount: Schema.optionalKey(AmountStringSchema),
  restakedReward: Schema.optionalKey(AmountStringSchema),
  autocompoundBalance: Schema.optionalKey(AmountStringSchema),
})

export type StakingPool = Schema.Schema.Type<typeof StakingPoolSchema>

export const AddressSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  itemsOnPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  address: Schema.String,
  balance: Schema.optionalKey(AmountStringSchema),
  totalReceived: Schema.optionalKey(AmountStringSchema),
  totalSent: Schema.optionalKey(AmountStringSchema),
  unconfirmedBalance: Schema.optionalKey(AmountStringSchema),
  unconfirmedTxs: Schema.Number.check(Schema.isInt()),
  unconfirmedSending: Schema.optionalKey(AmountStringSchema),
  unconfirmedReceiving: Schema.optionalKey(AmountStringSchema),
  immatureBalance: Schema.optionalKey(AmountStringSchema),
  txs: Schema.Number.check(Schema.isInt()),
  addrTxCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  nonTokenTxs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  internalTxs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  transactions: Schema.optionalKey(Schema.Array(TxSchema)),
  txids: Schema.optionalKey(Schema.Array(Schema.String)),
  nonce: Schema.optionalKey(Schema.String),
  confirmedNonce: Schema.optionalKey(Schema.String),
  usedTokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tokens: Schema.optionalKey(Schema.Array(TokenSchema)),
  secondaryValue: Schema.optionalKey(Schema.Number),
  tokensBaseValue: Schema.optionalKey(Schema.Number),
  tokensSecondaryValue: Schema.optionalKey(Schema.Number),
  totalBaseValue: Schema.optionalKey(Schema.Number),
  totalSecondaryValue: Schema.optionalKey(Schema.Number),
  contractInfo: Schema.optionalKey(ContractInfoResultSchema),
  erc20Contract: Schema.optionalKey(
    ContractInfoResultSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  addressAliases: Schema.optionalKey(AddressAliasesSchema),
  stakingPools: Schema.optionalKey(Schema.Array(StakingPoolSchema)),
  chainExtraData: Schema.optionalKey(AccountChainExtraDataSchema),
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const UtxoSchema = Schema.Struct({
  txid: Schema.String,
  vout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  value: Schema.optionalKey(AmountStringSchema),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  confirmations: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  address: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  lockTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  coinbase: Schema.optionalKey(Schema.Boolean),
})

export type Utxo = Schema.Schema.Type<typeof UtxoSchema>

export const BalanceHistorySchema = Schema.Struct({
  time: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  txs: Schema.Number.check(Schema.isInt()),
  received: Schema.optionalKey(AmountStringSchema),
  sent: Schema.optionalKey(AmountStringSchema),
  sentToSelf: Schema.optionalKey(AmountStringSchema),
  rates: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number)),
  txid: Schema.optionalKey(Schema.String),
})

export type BalanceHistory = Schema.Schema.Type<typeof BalanceHistorySchema>

export const BlockSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  itemsOnPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hash: Schema.String,
  previousBlockHash: Schema.optionalKey(Schema.String),
  nextBlockHash: Schema.optionalKey(Schema.String),
  height: Schema.Number.check(Schema.isInt()),
  confirmations: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  version: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  merkleRoot: Schema.optionalKey(Schema.String),
  nonce: Schema.optionalKey(Schema.String),
  bits: Schema.optionalKey(Schema.String),
  difficulty: Schema.optionalKey(Schema.String),
  tx: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Transaction ids when full transactions are not returned.',
    }),
  ),
  txCount: Schema.Number.check(Schema.isInt()),
  txs: Schema.optionalKey(
    Schema.Array(TxSchema).annotate({ description: 'Full transaction details for this page.' }),
  ),
  addressAliases: Schema.optionalKey(AddressAliasesSchema),
})

export type Block = Schema.Schema.Type<typeof BlockSchema>

export const BlockRawSchema = Schema.Struct({ hex: Schema.String })

export type BlockRaw = Schema.Schema.Type<typeof BlockRawSchema>

export const BlockFiltersSchema = Schema.Struct({
  P: Schema.Number.check(Schema.isInt()),
  M: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  zeroedKey: Schema.Boolean,
  blockFilters: Schema.Record(
    Schema.String,
    Schema.Struct({ blockHash: Schema.String, filter: Schema.String }),
  ),
})

export type BlockFilters = Schema.Schema.Type<typeof BlockFiltersSchema>

export const BackendInfoSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
  chain: Schema.optionalKey(Schema.String),
  blocks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  headers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  bestBlockHash: Schema.optionalKey(Schema.String),
  difficulty: Schema.optionalKey(Schema.String),
  sizeOnDisk: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  version: Schema.optionalKey(Schema.String),
  subversion: Schema.optionalKey(Schema.String),
  protocolVersion: Schema.optionalKey(Schema.String),
  timeOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  warnings: Schema.optionalKey(Schema.String),
  consensus_version: Schema.optionalKey(Schema.String),
  consensus: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Chain-specific consensus data.' }),
  ),
})

export type BackendInfo = Schema.Schema.Type<typeof BackendInfoSchema>

export const InternalStateColumnSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  keyBytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  valueBytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  updated: Schema.optionalKey(Schema.String),
})

export type InternalStateColumn = Schema.Schema.Type<typeof InternalStateColumnSchema>

export const BlockbookInfoSchema = Schema.Struct({
  coin: Schema.String,
  network: Schema.String,
  host: Schema.String,
  version: Schema.String,
  gitCommit: Schema.String,
  buildTime: Schema.String,
  syncMode: Schema.Boolean,
  initialSync: Schema.Boolean,
  inSync: Schema.Boolean,
  bestHeight: Schema.Number.check(Schema.isInt()),
  lastBlockTime: Schema.optionalKey(Schema.String),
  inSyncMempool: Schema.optionalKey(Schema.Boolean),
  lastMempoolTime: Schema.optionalKey(Schema.String),
  mempoolSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  decimals: Schema.Number.check(Schema.isInt()),
  dbSize: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  hasFiatRates: Schema.optionalKey(Schema.Boolean),
  hasTokenFiatRates: Schema.optionalKey(Schema.Boolean),
  currentFiatRatesTime: Schema.optionalKey(Schema.String),
  historicalFiatRatesTime: Schema.optionalKey(Schema.String),
  historicalTokenFiatRatesTime: Schema.optionalKey(Schema.String),
  supportedStakingPools: Schema.optionalKey(Schema.Array(Schema.String)),
  dbSizeFromColumns: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  dbColumns: Schema.optionalKey(Schema.Array(InternalStateColumnSchema)),
  about: Schema.String,
})

export type BlockbookInfo = Schema.Schema.Type<typeof BlockbookInfoSchema>

export const SystemInfoSchema = Schema.Struct({
  blockbook: Schema.optionalKey(BlockbookInfoSchema),
  backend: Schema.optionalKey(BackendInfoSchema),
})

export type SystemInfo = Schema.Schema.Type<typeof SystemInfoSchema>

export const FiatTickerSchema = Schema.Struct({
  ts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  rates: Schema.Record(Schema.String, Schema.Number),
  error: Schema.optionalKey(Schema.String),
})

export type FiatTicker = Schema.Schema.Type<typeof FiatTickerSchema>

export const AvailableVsCurrenciesSchema = Schema.Struct({
  ts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  available_currencies: Schema.Array(Schema.String),
  error: Schema.optionalKey(Schema.String),
})

export type AvailableVsCurrencies = Schema.Schema.Type<typeof AvailableVsCurrenciesSchema>

export const WsPrivatePendingSchema = Schema.Struct({
  nonces: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  txids: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description:
    'Ethereum-like only: the private (alternative send-tx / relay) transactions the wallet knows are in flight for the queried address. Only nonces drive behavior; txids are reserved for future use. See docs/evm-send.md.',
})

export type WsPrivatePending = Schema.Schema.Type<typeof WsPrivatePendingSchema>

export const WsAccountInfoReqSchema = Schema.Struct({
  descriptor: Schema.String,
  details: Schema.optionalKey(
    Schema.Literals(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs']),
  ),
  tokens: Schema.optionalKey(Schema.Literals(['derived', 'used', 'nonzero'])),
  protocols: Schema.optionalKey(Schema.Array(Schema.String)),
  pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  contractFilter: Schema.optionalKey(Schema.String),
  secondaryCurrency: Schema.optionalKey(Schema.String),
  gap: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  confirmedNonce: Schema.optionalKey(Schema.Boolean),
  privatePending: Schema.optionalKey(WsPrivatePendingSchema),
})

export type WsAccountInfoReq = Schema.Schema.Type<typeof WsAccountInfoReqSchema>

export const WsContractInfoReqSchema = Schema.Struct({
  contract: Schema.String,
  currency: Schema.optionalKey(Schema.String),
  protocols: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type WsContractInfoReq = Schema.Schema.Type<typeof WsContractInfoReqSchema>

export const WsBlockHashReqSchema = Schema.Struct({
  height: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
})

export type WsBlockHashReq = Schema.Schema.Type<typeof WsBlockHashReqSchema>

export const WsBlockReqSchema = Schema.Struct({
  id: Schema.String,
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10000)),
  ),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type WsBlockReq = Schema.Schema.Type<typeof WsBlockReqSchema>

export const WsAccountUtxoReqSchema = Schema.Struct({ descriptor: Schema.String })

export type WsAccountUtxoReq = Schema.Schema.Type<typeof WsAccountUtxoReqSchema>

export const WsBalanceHistoryReqSchema = Schema.Struct({
  descriptor: Schema.String,
  from: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  to: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  currencies: Schema.optionalKey(Schema.Array(Schema.String)),
  gap: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  groupBy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type WsBalanceHistoryReq = Schema.Schema.Type<typeof WsBalanceHistoryReqSchema>

export const WsTransactionReqSchema = Schema.Struct({ txid: Schema.String })

export type WsTransactionReq = Schema.Schema.Type<typeof WsTransactionReqSchema>

export const WsTransactionSpecificReqSchema = Schema.Struct({ txid: Schema.String })

export type WsTransactionSpecificReq = Schema.Schema.Type<typeof WsTransactionSpecificReqSchema>

export const WsEstimateFeeReqSchema = Schema.Struct({
  blocks: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  specific: Schema.optionalKey(
    Schema.Struct({
      conservative: Schema.optionalKey(Schema.Boolean),
      txsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      from: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
      data: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.String),
      privatePending: Schema.optionalKey(WsPrivatePendingSchema),
    }),
  ),
})

export type WsEstimateFeeReq = Schema.Schema.Type<typeof WsEstimateFeeReqSchema>

export const WsSendTransactionReqSchema = Schema.Struct({
  hex: Schema.optionalKey(Schema.String),
  disableAlternativeRpc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type WsSendTransactionReq = Schema.Schema.Type<typeof WsSendTransactionReqSchema>

export const WsMempoolFiltersReqSchema = Schema.Struct({
  scriptType: Schema.String,
  fromTimestamp: Schema.Number.check(Schema.isInt()),
  M: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type WsMempoolFiltersReq = Schema.Schema.Type<typeof WsMempoolFiltersReqSchema>

export const WsBlockFilterReqSchema = Schema.Struct({
  scriptType: Schema.String,
  blockHash: Schema.String,
  M: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type WsBlockFilterReq = Schema.Schema.Type<typeof WsBlockFilterReqSchema>

export const WsBlockFiltersBatchReqSchema = Schema.Struct({
  scriptType: Schema.String,
  bestKnownBlockHash: Schema.String,
  pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  M: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type WsBlockFiltersBatchReq = Schema.Schema.Type<typeof WsBlockFiltersBatchReqSchema>

export const WsRpcCallReqSchema = Schema.Struct({
  from: Schema.optionalKey(Schema.String),
  to: Schema.String,
  data: Schema.String,
})

export type WsRpcCallReq = Schema.Schema.Type<typeof WsRpcCallReqSchema>

export const WsSubscribeAddressesReqSchema = Schema.Struct({
  addresses: Schema.Array(Schema.String),
  newBlockTxs: Schema.optionalKey(Schema.Boolean),
})

export type WsSubscribeAddressesReq = Schema.Schema.Type<typeof WsSubscribeAddressesReqSchema>

export const WsSubscribeFiatRatesReqSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String),
  tokens: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type WsSubscribeFiatRatesReq = Schema.Schema.Type<typeof WsSubscribeFiatRatesReqSchema>

export const WsCurrentFiatRatesReqSchema = Schema.Struct({
  currencies: Schema.optionalKey(Schema.Array(Schema.String)),
  token: Schema.optionalKey(Schema.String),
})

export type WsCurrentFiatRatesReq = Schema.Schema.Type<typeof WsCurrentFiatRatesReqSchema>

export const WsFiatRatesForTimestampsReqSchema = Schema.Struct({
  timestamps: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  currencies: Schema.optionalKey(Schema.Array(Schema.String)),
  token: Schema.optionalKey(Schema.String),
})

export type WsFiatRatesForTimestampsReq = Schema.Schema.Type<
  typeof WsFiatRatesForTimestampsReqSchema
>

export const WsFiatRatesTickersListReqSchema = Schema.Struct({
  timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  token: Schema.optionalKey(Schema.String),
})

export type WsFiatRatesTickersListReq = Schema.Schema.Type<typeof WsFiatRatesTickersListReqSchema>

export const WsRequestSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Client-chosen request id echoed by the response.' }),
  method: Schema.Literals([
    'getAccountInfo',
    'getContractInfo',
    'getInfo',
    'getBlockHash',
    'getBlock',
    'getAccountUtxo',
    'getBalanceHistory',
    'getTransaction',
    'getTransactionSpecific',
    'estimateFee',
    'longTermFeeRate',
    'sendTransaction',
    'getMempoolFilters',
    'getBlockFilter',
    'getBlockFiltersBatch',
    'rpcCall',
    'subscribeNewBlock',
    'unsubscribeNewBlock',
    'subscribeNewTransaction',
    'unsubscribeNewTransaction',
    'subscribeAddresses',
    'unsubscribeAddresses',
    'subscribeFiatRates',
    'unsubscribeFiatRates',
    'ping',
    'getCurrentFiatRates',
    'getFiatRatesForTimestamps',
    'getFiatRatesTickersList',
  ]),
  params: Schema.optionalKey(
    Schema.Union([
      WsAccountInfoReqSchema,
      WsContractInfoReqSchema,
      WsBlockHashReqSchema,
      WsBlockReqSchema,
      WsAccountUtxoReqSchema,
      WsBalanceHistoryReqSchema,
      WsTransactionReqSchema,
      WsTransactionSpecificReqSchema,
      WsEstimateFeeReqSchema,
      WsSendTransactionReqSchema,
      WsMempoolFiltersReqSchema,
      WsBlockFilterReqSchema,
      WsBlockFiltersBatchReqSchema,
      WsRpcCallReqSchema,
      WsSubscribeAddressesReqSchema,
      WsSubscribeFiatRatesReqSchema,
      WsCurrentFiatRatesReqSchema,
      WsFiatRatesForTimestampsReqSchema,
      WsFiatRatesTickersListReqSchema,
      Schema.Struct({}).annotate({
        description:
          'Empty parameter object for methods such as getInfo, ping, and unsubscribe methods.',
      }),
    ]).annotate({ description: 'Method-specific request parameters.' }),
  ),
})

export type WsRequest = Schema.Schema.Type<typeof WsRequestSchema>

export const WsBackendInfoSchema = Schema.Struct({
  version: Schema.optionalKey(Schema.String),
  subversion: Schema.optionalKey(Schema.String),
  consensus_version: Schema.optionalKey(Schema.String),
  consensus: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Chain-specific consensus data.' }),
  ),
})

export type WsBackendInfo = Schema.Schema.Type<typeof WsBackendInfoSchema>

export const WsInfoResSchema = Schema.Struct({
  name: Schema.String,
  shortcut: Schema.String,
  network: Schema.String,
  decimals: Schema.Number.check(Schema.isInt()),
  version: Schema.String,
  bestHeight: Schema.Number.check(Schema.isInt()),
  bestHash: Schema.String,
  block0Hash: Schema.String,
  testnet: Schema.Boolean,
  backend: WsBackendInfoSchema,
})

export type WsInfoRes = Schema.Schema.Type<typeof WsInfoResSchema>

export const WsBlockHashResSchema = Schema.Struct({ hash: Schema.String })

export type WsBlockHashRes = Schema.Schema.Type<typeof WsBlockHashResSchema>

export const Eip1559FeeSchema = Schema.Struct({
  maxFeePerGas: Schema.optionalKey(AmountStringSchema),
  maxPriorityFeePerGas: Schema.optionalKey(AmountStringSchema),
  minWaitTimeEstimate: Schema.optionalKey(Schema.Number),
  maxWaitTimeEstimate: Schema.optionalKey(Schema.Number),
})

export type Eip1559Fee = Schema.Schema.Type<typeof Eip1559FeeSchema>

export const Eip1559FeesSchema = Schema.Struct({
  baseFeePerGas: Schema.optionalKey(AmountStringSchema),
  low: Schema.optionalKey(Eip1559FeeSchema),
  medium: Schema.optionalKey(Eip1559FeeSchema),
  high: Schema.optionalKey(Eip1559FeeSchema),
  instant: Schema.optionalKey(Eip1559FeeSchema),
  networkCongestion: Schema.optionalKey(Schema.Number),
  latestPriorityFeeRange: Schema.optionalKey(Schema.Array(AmountStringSchema)),
  historicalPriorityFeeRange: Schema.optionalKey(Schema.Array(AmountStringSchema)),
  historicalBaseFeeRange: Schema.optionalKey(Schema.Array(AmountStringSchema)),
  priorityFeeTrend: Schema.optionalKey(Schema.Literals(['up', 'down'])),
  baseFeeTrend: Schema.optionalKey(Schema.Literals(['up', 'down'])),
})

export type Eip1559Fees = Schema.Schema.Type<typeof Eip1559FeesSchema>

export const WsEstimateFeeResSchema = Schema.Struct({
  feePerTx: Schema.optionalKey(AmountStringSchema),
  feePerUnit: Schema.optionalKey(AmountStringSchema),
  feeLimit: Schema.optionalKey(AmountStringSchema),
  eip1559: Schema.optionalKey(Eip1559FeesSchema),
})

export type WsEstimateFeeRes = Schema.Schema.Type<typeof WsEstimateFeeResSchema>

export const FiatTickersSchema = Schema.Struct({ tickers: Schema.Array(FiatTickerSchema) })

export type FiatTickers = Schema.Schema.Type<typeof FiatTickersSchema>

export const WsRpcCallResSchema = Schema.Struct({ data: Schema.String })

export type WsRpcCallRes = Schema.Schema.Type<typeof WsRpcCallResSchema>

export const MempoolTxidFilterEntriesSchema = Schema.Struct({
  entries: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  usedZeroedKey: Schema.optionalKey(Schema.Boolean),
})

export type MempoolTxidFilterEntries = Schema.Schema.Type<typeof MempoolTxidFilterEntriesSchema>

export const WsErrorDataSchema = Schema.Struct({ error: Schema.Struct({ message: Schema.String }) })

export type WsErrorData = Schema.Schema.Type<typeof WsErrorDataSchema>

export const WsResponseSchema = Schema.Struct({
  id: Schema.String,
  data: Schema.Union([
    WsInfoResSchema,
    WsBlockHashResSchema,
    BlockSchema,
    AddressSchema,
    Schema.Array(UtxoSchema),
    TxSchema,
    WsEstimateFeeResSchema,
    ResultStringResponseSchema,
    FiatTickerSchema,
    FiatTickersSchema,
    AvailableVsCurrenciesSchema,
    WsRpcCallResSchema,
    MempoolTxidFilterEntriesSchema,
    WsErrorDataSchema,
    Schema.Struct({}),
  ]).annotate({ description: 'Method-specific result, or WsErrorData on failure.' }),
})

export type WsResponse = Schema.Schema.Type<typeof WsResponseSchema>

export const EthereumGasDataSchema = Schema.Struct({
  baseFeePerGas: Schema.optionalKey(AmountStringSchema),
  blockGasUsed: Schema.optionalKey(AmountStringSchema),
  blockGasLimit: Schema.optionalKey(AmountStringSchema),
}).annotate({
  description:
    "EVM block-level gas figures pushed with subscribeNewBlock notifications, used by the frontend to deterministically project the next block's EIP-1559 base fee. Decimal strings, omitted for pre-London blocks.\n",
})

export type EthereumGasData = Schema.Schema.Type<typeof EthereumGasDataSchema>

export const WsNewBlockSchema = Schema.Struct({
  height: Schema.Number,
  hash: Schema.String,
  evmData: Schema.Union([EthereumGasDataSchema, Schema.Null]).annotate({
    description: 'EVM gas data for the EIP-1559 base-fee projection; null on non-EVM chains.',
  }),
}).annotate({
  description: 'Pushed to subscribeNewBlock subscribers when a new block is connected.',
})

export type WsNewBlock = Schema.Schema.Type<typeof WsNewBlockSchema>

export const PageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
export const PageSizeParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
export const BlockPageSizeParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
export const FromHeightParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
export const ToHeightParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
export const DetailsParamsSchema = Schema.Literals([
  'basic',
  'tokens',
  'tokenBalances',
  'txids',
  'txslight',
  'txs',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('txids')))
export const TokensParamsSchema = Schema.Literals(['nonzero', 'used', 'derived']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('nonzero')),
)
export const FilterParamsSchema = Schema.Union([
  Schema.Literals(['inputs', 'outputs']),
  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
    .pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    )
    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
])
export const ContractFilterParamsSchema = Schema.String
export const ProtocolsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['erc4626'] }))),
    ),
  ),
)
export const SecondaryCurrencyParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['usd'] })
export const GapParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10000))
export const ConfirmedNonceParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)

export const ErrorResponse = {
  description:
    'Public API error. Public validation errors are HTTP 400; internal errors are HTTP 500.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: { error: { $ref: '#/components/examples/Error' } },
    },
  },
}

export const ErrorExample = {
  summary: 'REST error',
  value: { error: "Transaction 'missing-txid' not found" },
}
export const StatusExample = {
  summary: 'Blockbook and backend status',
  value: {
    blockbook: {
      coin: 'Bitcoin',
      network: 'BTC',
      host: 'backend5',
      version: '0.5.1',
      gitCommit: 'a0960c8e',
      buildTime: '2024-08-08T12:32:50+00:00',
      syncMode: true,
      initialSync: false,
      inSync: true,
      bestHeight: 860730,
      lastBlockTime: '2024-09-10T08:19:04.471017534Z',
      inSyncMempool: true,
      lastMempoolTime: '2024-09-10T08:42:39.38871351Z',
      mempoolSize: 232021,
      decimals: 8,
      dbSize: 761283489075,
      hasFiatRates: true,
      currentFiatRatesTime: '2024-09-10T08:42:00.898792419Z',
      historicalFiatRatesTime: '2024-09-10T00:00:00Z',
      about: 'Blockbook - blockchain indexer for Trezor Suite.',
    },
    backend: {
      chain: 'main',
      blocks: 860730,
      headers: 860730,
      bestBlockHash: '00000000000000000000effeb0c4460480e6a347deab95332c63007a68646ee5',
      difficulty: '89471664776970.77',
      sizeOnDisk: 681584532221,
      version: '270100',
      subversion: '/Satoshi:27.1.0/',
      protocolVersion: '70016',
    },
  },
}
export const BlockHashExample = {
  summary: 'Block hash at height',
  value: { blockHash: '0000000000000000000b7b8574bc6fd285825ec2dbcbeca149121fc05b0c828c' },
}
export const RawBlockExample = { summary: 'Raw block', value: { hex: '00000020f3e9...' } }
export const BlockFiltersExample = {
  summary: 'Compact block filters',
  value: {
    P: 19,
    M: 784931,
    zeroedKey: false,
    blockFilters: {
      '860730': {
        blockHash: '00000000000000000000effeb0c4460480e6a347deab95332c63007a68646ee5',
        filter: '0286f0...',
      },
    },
  },
}
export const BitcoinTransactionConfirmedExample = {
  summary: 'Bitcoin-like confirmed transaction',
  value: {
    txid: '8c1e3dec662d1f2a5e322ccef5eca263f98eb16723c6f990be0c88c1db113fb1',
    version: 2,
    lockTime: 860729,
    vin: [
      {
        txid: '0eb7b574373de2c88d0dc1444f49947c681d0437d21361f9ebb4dd09c62f2a66',
        vout: 1,
        sequence: 4294967293,
        n: 0,
        addresses: ['bc1qmgwnfjlda4ns3g6g3yz74w6scnn9yu2ts82yyc'],
        isAddress: true,
        value: '10106300',
      },
    ],
    vout: [
      {
        value: '175000',
        n: 0,
        hex: '76a914ecc999d554eaa3efa5e871c28f58b549c36ec51788ac',
        addresses: ['1Nb1ykSD7J5k4RFjJQGsrD9gxBE6jzfNa9'],
        isAddress: true,
      },
      {
        value: '9888100',
        n: 1,
        hex: '001496f152a0919487624bf4f13f46f0d20fa10d9acc',
        addresses: ['bc1qjmc49gy3jjrkyjl57yl5duxjp7ssmxkvh5t2q5'],
        isAddress: true,
      },
    ],
    blockHash: '00000000000000000000effeb0c4460480e6a347deab95332c63007a68646ee5',
    blockHeight: 860730,
    confirmations: 1,
    blockTime: 1725956288,
    size: 225,
    vsize: 144,
    value: '10063100',
    valueIn: '10106300',
    fees: '43200',
    hex: '02000000000101662a...',
  },
}
export const BitcoinTransactionUnconfirmedExample = {
  summary: 'Bitcoin-like unconfirmed transaction',
  value: {
    txid: '73b1ad97194e426031e5c692869de2d83dc2ff6033fc6f0ab5514345f92eaf0d',
    version: 2,
    vin: [
      {
        txid: 'bccbebb64b1613ada74eefa96753088a80fefa53a10e42c66eef1899371bc096',
        n: 0,
        addresses: ['bc1q9lh77es6m8ztr7muwcec00ewn8fxakpl9jwv8y'],
        isAddress: true,
        value: '371042',
      },
    ],
    vout: [
      {
        value: '293135',
        n: 0,
        hex: '0014aafd7386f99f4b508ec05ee8f7edc2e07126620a',
        addresses: ['bc1q4t7h8phena94prkqtm500mwzupcjvcs2akcdy9'],
        isAddress: true,
      },
    ],
    blockHeight: -1,
    confirmations: 0,
    confirmationETABlocks: 1,
    confirmationETASeconds: 619,
    blockTime: 1725959035,
    size: 222,
    vsize: 141,
    value: '367157',
    valueIn: '371042',
    fees: '3885',
    rbf: true,
  },
}
export const EthereumTransactionExample = {
  summary: 'Ethereum-like transaction',
  value: {
    txid: '0xa6c8ae1f91918d09cf2bd67bbac4c168849e672fd81316fa1d26bb9b4fc0f790',
    vin: [{ n: 0, addresses: ['0xd446089cf19C3D3Eb1743BeF3A852293Fd2C7775'], isAddress: true }],
    vout: [
      {
        value: '5615959129349132871',
        n: 0,
        addresses: ['0xC36442b4a4522E871399CD717aBDD847Ab11FE88'],
        isAddress: true,
      },
    ],
    blockHash: '0x10ea8cfecda89d6d864c1d919911f819c9febc2b455b48c9918cee3c6cdc4adb',
    blockHeight: 16529834,
    confirmations: 3,
    blockTime: 1675204631,
    value: '5615959129349132871',
    fees: '19141662404282012',
    tokenTransfers: [
      {
        type: 'ERC20',
        standard: 'ERC20',
        from: '0xd446089cf19C3D3Eb1743BeF3A852293Fd2C7775',
        to: '0x3B685307C8611AFb2A9E83EBc8743dc20480716E',
        contract: '0x4E15361FD6b4BB609Fa63C81A2be19d873717870',
        name: 'Fantom Token',
        symbol: 'FTM',
        decimals: 18,
        value: '15362368338194882707417',
      },
    ],
    ethereumSpecific: {
      status: 1,
      nonce: 505,
      gasLimit: 550941,
      gasUsed: 434686,
      gasPrice: '44035608242',
      effectiveGasPrice: '44035608242',
      maxPriorityFeePerGas: '44035608243',
      maxFeePerGas: '44035608244',
      baseFeePerGas: '2035608244',
      data: '0xac9650d800000000000000000000',
      parsedData: {
        methodId: '0xfa2b068f',
        name: 'Mint',
        function: 'mint(address, uint256, uint32, bytes32[], address)',
        params: [{ type: 'address', values: ['0xa5fD1Da088598e88ba731B0E29AECF0BC2A31F82'] }],
      },
      internalTransfers: [
        {
          type: 0,
          from: '0xC36442b4a4522E871399CD717aBDD847Ab11FE88',
          to: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
          value: '5615959129349132871',
        },
      ],
    },
    addressAliases: {
      '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2': { Type: 'Contract', Alias: 'Wrapped Ether' },
    },
  },
}
export const TransactionSpecificExample = {
  summary: 'Backend-native transaction JSON',
  value: {
    hex: '040000808...8e6e73cb009',
    txid: '7a0a0ff6f67bac2a856c7296382b69151949878de6fb0d01a8efa197182b2913',
    size: 1809,
    overwintered: true,
    version: 4,
    versiongroupid: '892f2085',
    locktime: 0,
    expiryheight: 495680,
    vin: [],
    vout: [],
    blockhash: '0000000001c4aa394e796dd1b82e358f114535204f6f5b6cf4ad58dc439c47af',
    height: 495665,
    confirmations: 2145803,
    time: 1552301566,
    blocktime: 1552301566,
  },
}
export const RawTransactionExample = {
  summary: 'Raw transaction hex',
  value: '02000000000101662a2fc609ddb4eb...',
}
export const SendTransactionExample = {
  summary: 'Broadcast result',
  value: { result: '7c3be24063f268aaa1ed81b64776798f56088757641a34fb156c4f51ed2e9d25' },
}
export const BitcoinAddressTxidsExample = {
  summary: 'Address with transaction ids',
  value: {
    page: 1,
    totalPages: 1,
    itemsOnPage: 1000,
    address: 'bc1q0wd209cv5k9pd9mhk7nspacywcj038xxdhnt5u',
    balance: '4225100',
    totalReceived: '4225100',
    totalSent: '0',
    unconfirmedBalance: '0',
    unconfirmedTxs: 0,
    txs: 2,
    txids: [
      '0db6010dc0815a4bdaa505bd1ccc851056b0d53c7e4ea7af39c4d648a2c0c019',
      '7532920ddc506218337cceac978cce9c7f98e27ad3226dee55f3e934e0b32e80',
    ],
  },
}
export const EthereumAddressTokenBalancesExample = {
  summary: 'Ethereum address with token balances and secondary currency',
  value: {
    address: '0x2df3951b2037bA620C20Ed0B73CCF45Ea473e83B',
    balance: '21004631949601199',
    unconfirmedBalance: '0',
    unconfirmedTxs: 0,
    txs: 5,
    nonTokenTxs: 3,
    nonce: '1',
    tokens: [
      {
        type: 'ERC20',
        standard: 'ERC20',
        name: 'Tether USD',
        contract: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
        transfers: 3,
        symbol: 'USDT',
        decimals: 6,
        balance: '4913000000',
        baseValue: 3.104622978658881,
        secondaryValue: 4914.214559070491,
      },
    ],
    secondaryValue: 33.247601671503574,
    tokensBaseValue: 3.104622978658881,
    tokensSecondaryValue: 4914.214559070491,
    totalBaseValue: 3.125627610608482,
    totalSecondaryValue: 4947.462160741995,
  },
}
export const ContractInfoExample = {
  summary: 'Contract metadata with ERC4626 enrichment',
  value: {
    type: 'ERC20',
    standard: 'ERC20',
    contract: '0x0000000000000000000000000000000000000001',
    name: 'Vault Share',
    symbol: 'vETH',
    decimals: 18,
    rates: { baseRate: 0.000523, currency: 'usd', secondaryRate: 1.24 },
    protocols: {
      erc4626: {
        asset: {
          contract: '0x0000000000000000000000000000000000000002',
          name: 'Wrapped Ether',
          symbol: 'WETH',
          decimals: 18,
        },
        share: {
          contract: '0x0000000000000000000000000000000000000001',
          name: 'Vault Share',
          symbol: 'vETH',
          decimals: 18,
        },
        totalAssets: '123456789',
        convertToAssets1Share: '1000000000000000000',
        convertToShares1Asset: '1000000000000000000',
        previewDeposit1Asset: '999999999999999999',
        previewRedeem1Share: '1000000000000000000',
      },
    },
    blockHeight: 12345678,
  },
}
export const XpubAddressExample = {
  summary: 'XPUB account',
  value: {
    page: 1,
    totalPages: 1,
    itemsOnPage: 1000,
    address: 'dgub8sbe5Mi8LA4dXB9zPfLZW8arm...9Vjp2HHx91xdDEmWYpmD49fpoUYF',
    balance: '90000000',
    totalReceived: '3093381250',
    totalSent: '3083381250',
    unconfirmedBalance: '0',
    unconfirmedTxs: 0,
    txs: 5,
    txids: ['383ccb5da16fccad294e24a2ef77bdee5810573bb1b252d8b2af4f0ac8c4e04c'],
    usedTokens: 2,
    tokens: [
      {
        type: 'XPUBAddress',
        standard: 'XPUBAddress',
        name: 'DUCd1B3YBiXL5By15yXgSLZtEkvwsgEdqS',
        path: "m/44'/3'/0'/0/0",
        transfers: 3,
        decimals: 8,
        balance: '90000000',
        totalReceived: '2903986975',
        totalSent: '2803986975',
      },
    ],
    secondaryValue: 21195.47633568,
  },
}
export const UtxoListExample = {
  summary: 'UTXOs',
  value: [
    {
      txid: '13d26cd939bf5d155b1c60054e02d9c9b832a85e6ec4f2411be44b6b5a2842e9',
      vout: 0,
      value: '1422303206539',
      confirmations: 0,
      lockTime: 2648100,
    },
    {
      txid: 'a79e396a32e10856c97b95f43da7e9d2b9a11d446f7638dbd75e5e7603128cac',
      vout: 1,
      value: '39748685',
      height: 2648043,
      confirmations: 47,
      coinbase: true,
    },
  ],
}
export const BlockExample = {
  summary: 'Block with transactions',
  value: {
    page: 1,
    totalPages: 1,
    itemsOnPage: 1000,
    hash: '760f8ed32894ccce9c1ea11c8a019cadaa82bcb434b25c30102dd7e43f326217',
    previousBlockHash: '786a1f9f38493d32fd9f9c104d748490a070bc74a83809103bcadd93ae98288f',
    nextBlockHash: '151615691b209de41dda4798a07e62db8429488554077552ccb1c4f8c7e9f57a',
    height: 2648059,
    confirmations: 47,
    size: 951,
    time: 1553096617,
    version: '6422787',
    merkleRoot: '6783f6083788c4f69b8af23bd2e4a194cf36ac34d590dfd97e510fe7aebc72c8',
    nonce: '0',
    bits: '1a063f3b',
    difficulty: '2685605.260733312',
    txCount: 2,
    txs: [
      {
        txid: '2b9fc57aaa8d01975631a703b0fc3f11d70671953fc769533b8078a04d029bf9',
        vin: [{ n: 0, isAddress: false, value: '0' }],
        vout: [
          {
            value: '1000100000000',
            n: 0,
            addresses: ['D6ravJL6Fgxtgp8k2XZZt1QfUmwwGuLwQJ'],
            isAddress: true,
          },
        ],
        blockHash: '760f8ed32894ccce9c1ea11c8a019cadaa82bcb434b25c30102dd7e43f326217',
        blockHeight: 2648059,
        confirmations: 47,
        blockTime: 1553096617,
        value: '1000100000000',
        valueIn: '0',
        fees: '0',
      },
    ],
  },
}
export const EstimateFeeExample = { summary: 'Fee estimate', value: { result: '0.00002460' } }
export const FeeStatsExample = {
  summary: 'Fee statistics',
  value: {
    txCount: 1820,
    totalFeesSat: '182000000',
    averageFeePerKb: 23.41,
    decilesFeePerKb: [3.1, 5.4, 8.8, 11.2, 15.7, 20.3, 26.8, 35.1, 48.4, 91.6],
  },
}
export const TickersListExample = {
  summary: 'Available fiat currencies',
  value: { ts: 1574346615, available_currencies: ['eur', 'usd'] },
}
export const FiatTickerAllExample = {
  summary: 'All available rates',
  value: { ts: 1574346615, rates: { eur: 7134.1, usd: 7914.5 } },
}
export const FiatTickerUsdExample = {
  summary: 'Single currency rate',
  value: { ts: 1574346615, rates: { usd: 7914.5 } },
}
export const FiatTickerUnavailableExample = {
  summary: 'Unavailable rate marker',
  value: { ts: 7980386400, rates: { usd: -1 } },
}
export const MultiTickersExample = {
  summary: 'Rates for multiple timestamps',
  value: [
    { ts: 1574346615, rates: { usd: 7914.5 } },
    { ts: 1574433015, rates: { usd: 7344.2 } },
  ],
}
export const BalanceHistoryAllRatesExample = {
  summary: 'Balance history with all rates',
  value: [
    {
      time: 1578391200,
      txs: 5,
      received: '5000000',
      sent: '0',
      sentToSelf: '100000',
      rates: { usd: 7855.9, eur: 6838.13 },
    },
    {
      time: 1578488400,
      txs: 1,
      received: '0',
      sent: '5000000',
      sentToSelf: '0',
      rates: { usd: 8283.11, eur: 7464.45 },
    },
  ],
}
export const BalanceHistoryUsdExample = {
  summary: 'Balance history with USD only',
  value: [
    {
      time: 1578391200,
      txs: 5,
      received: '5000000',
      sent: '0',
      sentToSelf: '0',
      rates: { usd: 7855.9 },
    },
    {
      time: 1578488400,
      txs: 1,
      received: '0',
      sent: '5000000',
      sentToSelf: '0',
      rates: { usd: 8283.11 },
    },
  ],
}
export const BalanceHistoryGroupedExample = {
  summary: 'Grouped balance history',
  value: [
    {
      time: 1578355200,
      txs: 6,
      received: '5000000',
      sent: '5000000',
      sentToSelf: '0',
      rates: { usd: 7734.45 },
    },
  ],
}
export const WebSocketGetInfoRequestExample = {
  summary: 'Get current Blockbook info',
  value: { id: '1', method: 'getInfo', params: {} },
}
export const WebSocketSubscribeAddressesRequestExample = {
  summary: 'Subscribe to address activity',
  value: {
    id: '1',
    method: 'subscribeAddresses',
    params: {
      addresses: [
        'mnYYiDCb2JZXnqEeXta1nkt5oCVe2RVhJj',
        'tb1qp0we5epypgj4acd2c4au58045ruud2pd6heuee',
      ],
      newBlockTxs: true,
    },
  },
}
export const WebSocketGetContractInfoRequestExample = {
  summary: 'Get contract metadata with ERC4626 enrichment',
  value: {
    id: '1',
    method: 'getContractInfo',
    params: {
      contract: '0x0000000000000000000000000000000000000001',
      currency: 'usd',
      protocols: ['erc4626'],
    },
  },
}
export const WebSocketGetBlockRequestExample = {
  summary: 'Get a block with paged transactions',
  value: {
    id: '1',
    method: 'getBlock',
    params: {
      id: '760f8ed32894ccce9c1ea11c8a019cadaa82bcb434b25c30102dd7e43f326217',
      page: 1,
      pageSize: 1000,
    },
  },
}

export const getApiStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemInfoSchema),
})

export const getApiIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemInfoSchema),
})

export const getApiV2BlockIndexHeightHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  response: Schema.toStandardSchemaV1(BlockHashResponseSchema),
})

export const getApiV2BlockBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ blockId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BlockSchema),
})

export const getApiV2RawblockBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ blockId: Schema.String })),
  response: Schema.toStandardSchemaV1(BlockRawSchema),
})

export const getApiV2BlockFiltersIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scriptType: Schema.String,
      lastN: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      to: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BlockFiltersSchema),
})

export const getApiV2TxTxidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      spending: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TxSchema),
})

export const getApiV2TxSpecificTxidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'Arbitrary chain-specific transaction payload.' }),
  ),
})

export const getApiRawtxTxidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV2SendtxHexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ hex: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]+$/)) }),
  ),
  response: Schema.toStandardSchemaV1(SendTransactionResponseSchema),
})

export const postApiV2SendtxIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SendTransactionResponseSchema),
})

export const getApiV2AddressAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      to: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      details: Schema.Literals([
        'basic',
        'tokens',
        'tokenBalances',
        'txids',
        'txslight',
        'txs',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('txids'))),
      filter: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['inputs', 'outputs']),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ]),
      ),
      contract: Schema.optionalKey(Schema.String),
      protocols: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['erc4626'] })),
          ),
        ),
      ),
      secondary: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
      confirmedNonce: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AddressSchema),
})

export const getApiV2XpubXpubHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ xpub: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      to: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      details: Schema.Literals([
        'basic',
        'tokens',
        'tokenBalances',
        'txids',
        'txslight',
        'txs',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('txids'))),
      tokens: Schema.Literals(['nonzero', 'used', 'derived']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('nonzero')),
      ),
      filter: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['inputs', 'outputs']),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ]),
      ),
      contract: Schema.optionalKey(Schema.String),
      protocols: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['erc4626'] })),
          ),
        ),
      ),
      secondary: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
      gap: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AddressSchema),
})

export const getApiV2UtxoDescriptorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ descriptor: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      confirmed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      gap: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UtxoSchema)),
})

export const getApiV2BalancehistoryDescriptorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ descriptor: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      to: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      fiatcurrency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
      groupBy: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      gap: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BalanceHistorySchema)),
})

export const getApiV2ContractContractHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contract: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
      protocols: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['erc4626'] })),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContractInfoResultSchema),
})

export const getApiV2EstimatefeeBlocksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      blocks: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      conservative: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResultStringResponseSchema),
})

export const getApiV2FeestatsBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ blockId: Schema.String })),
  response: Schema.toStandardSchemaV1(FeeStatsSchema),
})

export const getApiV2TickersIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
      timestamp: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      block: Schema.optionalKey(Schema.String),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FiatTickerSchema),
})

export const getApiV2MultiTickersIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timestamp: Schema.String.check(Schema.isPattern(/^[0-9]+(,[0-9]+)*$/)).annotate({
        jsonSchemaExamples: ['1710000000,1720000000'],
      }),
      currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FiatTickerSchema)),
})

export const getApiV2TickersListIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timestamp: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AvailableVsCurrenciesSchema),
})

export const getApiV1BlockIndexHeightHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  response: Schema.toStandardSchemaV1(BlockHashResponseSchema),
})

export const getApiV1TxTxidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })),
  response: Schema.toStandardSchemaV1(LegacyObjectSchema),
})

export const getApiV1AddressAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(LegacyObjectSchema),
})

export const getApiV1UtxoAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(LegacyObjectSchema)),
})

export const getApiV1BlockBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ blockId: Schema.String })),
  response: Schema.toStandardSchemaV1(LegacyObjectSchema),
})

export const getApiV1EstimatefeeBlocksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      blocks: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResultStringResponseSchema),
})

export const getApiV1SendtxHexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ hex: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]+$/)) }),
  ),
  response: Schema.toStandardSchemaV1(SendTransactionResponseSchema),
})

export const postApiV1SendtxIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SendTransactionResponseSchema),
})

export const getWebsocketHandler = defineHandler({})
