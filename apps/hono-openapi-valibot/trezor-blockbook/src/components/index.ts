import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const LegacyObjectSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description(
      'Legacy Bitcore Insight-compatible payload. Use API V2 for stable typed schemas.',
    ),
  ),
  v.metadata({ ref: 'LegacyObject' }),
)

export type LegacyObject = v.InferOutput<typeof LegacyObjectSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({ error: v.pipe(v.string(), v.description('Human-readable error message.')) }),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const AmountStringSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^-?[0-9]+$/)),
    v.description('Integer amount in the lowest chain denomination, encoded as a string.'),
    v.metadata({ examples: ['100000000', '17177839694340'] }),
  ),
  v.metadata({ ref: 'AmountString' }),
)

export type AmountString = v.InferOutput<typeof AmountStringSchema>

export const TokenStandardSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Token standard name. Empty string means no token standard is known.'),
  ),
  v.metadata({ ref: 'TokenStandard' }),
)

export type TokenStandard = v.InferOutput<typeof TokenStandardSchema>

export const BlockHashResponseSchema = v.pipe(
  v.object({ blockHash: v.string() }),
  v.metadata({ ref: 'BlockHashResponse' }),
)

export type BlockHashResponse = v.InferOutput<typeof BlockHashResponseSchema>

export const ResultStringResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.string(),
      v.description('Result string, usually a decimal amount in chain base currency.'),
    ),
  }),
  v.metadata({ ref: 'ResultStringResponse' }),
)

export type ResultStringResponse = v.InferOutput<typeof ResultStringResponseSchema>

export const SendTransactionResponseSchema = v.pipe(
  v.object({ result: v.pipe(v.string(), v.description('Broadcast transaction id/hash.')) }),
  v.metadata({ ref: 'SendTransactionResponse' }),
)

export type SendTransactionResponse = v.InferOutput<typeof SendTransactionResponseSchema>

export const AddressAliasSchema = v.pipe(
  v.partial(v.object({ Type: v.string(), Alias: v.string() })),
  v.metadata({ ref: 'AddressAlias' }),
)

export type AddressAlias = v.InferOutput<typeof AddressAliasSchema>

export const AddressAliasesSchema = v.pipe(
  v.record(v.string(), AddressAliasSchema),
  v.metadata({ ref: 'AddressAliases' }),
)

export type AddressAliases = v.InferOutput<typeof AddressAliasesSchema>

export const MultiTokenValueSchema = v.pipe(
  v.partial(v.object({ id: AmountStringSchema, value: AmountStringSchema })),
  v.metadata({ ref: 'MultiTokenValue' }),
)

export type MultiTokenValue = v.InferOutput<typeof MultiTokenValueSchema>

export const TokenTransferSchema = v.pipe(
  v.object({
    type: v.pipe(TokenStandardSchema, v.metadata({ deprecated: true })),
    standard: TokenStandardSchema,
    from: v.string(),
    to: v.string(),
    contract: v.string(),
    name: v.optional(v.string()),
    symbol: v.optional(v.string()),
    decimals: v.pipe(v.number(), v.integer()),
    value: v.optional(AmountStringSchema),
    multiTokenValues: v.optional(v.array(MultiTokenValueSchema)),
  }),
  v.metadata({ ref: 'TokenTransfer' }),
)

export type TokenTransfer = v.InferOutput<typeof TokenTransferSchema>

export const VinSchema = v.pipe(
  v.object({
    txid: v.optional(v.string()),
    vout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
    sequence: v.optional(v.pipe(v.number(), v.integer())),
    n: v.pipe(v.number(), v.integer(), v.minValue(0)),
    addresses: v.optional(v.array(v.string())),
    isAddress: v.boolean(),
    isOwn: v.optional(v.boolean()),
    value: v.optional(AmountStringSchema),
    hex: v.optional(v.string()),
    asm: v.optional(v.string()),
    coinbase: v.optional(v.string()),
  }),
  v.metadata({ ref: 'Vin' }),
)

export type Vin = v.InferOutput<typeof VinSchema>

export const VoutSchema = v.pipe(
  v.object({
    value: v.optional(AmountStringSchema),
    n: v.pipe(v.number(), v.integer(), v.minValue(0)),
    spent: v.optional(v.boolean()),
    spentTxId: v.optional(v.string()),
    spentIndex: v.optional(v.pipe(v.number(), v.integer())),
    spentHeight: v.optional(v.pipe(v.number(), v.integer())),
    hex: v.optional(v.string()),
    asm: v.optional(v.string()),
    addresses: v.union([v.array(v.string()), v.null()]),
    isAddress: v.boolean(),
    isOwn: v.optional(v.boolean()),
    type: v.optional(v.string()),
  }),
  v.metadata({ ref: 'Vout' }),
)

export type Vout = v.InferOutput<typeof VoutSchema>

export const EthereumInternalTransferSchema = v.pipe(
  v.object({
    type: v.pipe(v.number(), v.integer()),
    from: v.string(),
    to: v.string(),
    value: v.optional(AmountStringSchema),
  }),
  v.metadata({ ref: 'EthereumInternalTransfer' }),
)

export type EthereumInternalTransfer = v.InferOutput<typeof EthereumInternalTransferSchema>

export const EthereumParsedInputParamSchema = v.pipe(
  v.object({ type: v.string(), values: v.optional(v.array(v.string())) }),
  v.metadata({ ref: 'EthereumParsedInputParam' }),
)

export type EthereumParsedInputParam = v.InferOutput<typeof EthereumParsedInputParamSchema>

export const EthereumParsedInputDataSchema = v.pipe(
  v.object({
    methodId: v.pipe(v.string(), v.description('First 4 bytes of the input data.')),
    name: v.pipe(v.string(), v.description('Parsed function name when recognized.')),
    function: v.optional(
      v.pipe(v.string(), v.description('Full function signature when recognized.')),
    ),
    params: v.optional(v.array(EthereumParsedInputParamSchema)),
    parsedDataTruncated: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'True when input data exceeded the parse-size budget and parameters were not decoded.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'EthereumParsedInputData' }),
)

export type EthereumParsedInputData = v.InferOutput<typeof EthereumParsedInputDataSchema>

export const EthereumSpecificSchema = v.pipe(
  v.object({
    type: v.optional(v.pipe(v.number(), v.integer())),
    createdContract: v.optional(v.string()),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('1 success, 0 failed, -1 pending.'),
    ),
    error: v.optional(v.string()),
    nonce: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    gasLimit: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    gasUsed: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    gasPrice: v.optional(AmountStringSchema),
    effectiveGasPrice: v.optional(AmountStringSchema),
    maxPriorityFeePerGas: v.optional(AmountStringSchema),
    maxFeePerGas: v.optional(AmountStringSchema),
    baseFeePerGas: v.optional(AmountStringSchema),
    l1Fee: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    l1FeeScalar: v.optional(v.string()),
    l1GasPrice: v.optional(AmountStringSchema),
    l1GasUsed: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    data: v.optional(v.string()),
    parsedData: v.optional(EthereumParsedInputDataSchema),
    internalTransfers: v.optional(v.array(EthereumInternalTransferSchema)),
  }),
  v.metadata({ ref: 'EthereumSpecific' }),
)

export type EthereumSpecific = v.InferOutput<typeof EthereumSpecificSchema>

export const TxChainExtraDataSchema = v.pipe(
  v.object({
    payloadType: v.pipe(
      v.string(),
      v.description('Discriminator for normalized chain-specific payloads, for example tron.'),
    ),
    payload: v.optional(v.any()),
  }),
  v.metadata({ ref: 'TxChainExtraData' }),
)

export type TxChainExtraData = v.InferOutput<typeof TxChainExtraDataSchema>

export const AccountChainExtraDataSchema = v.pipe(
  v.object({ payloadType: v.string(), payload: v.optional(v.any()) }),
  v.metadata({ ref: 'AccountChainExtraData' }),
)

export type AccountChainExtraData = v.InferOutput<typeof AccountChainExtraDataSchema>

export const TxSchema = v.pipe(
  v.object({
    txid: v.string(),
    version: v.optional(v.pipe(v.number(), v.integer())),
    lockTime: v.optional(v.pipe(v.number(), v.integer())),
    vin: v.array(VinSchema),
    vout: v.array(VoutSchema),
    blockHash: v.optional(v.string()),
    blockHeight: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('-1 for unconfirmed transactions.'),
    ),
    confirmations: v.pipe(v.number(), v.integer(), v.minValue(0)),
    confirmationETABlocks: v.optional(v.pipe(v.number(), v.integer())),
    confirmationETASeconds: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    blockTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    size: v.optional(v.pipe(v.number(), v.integer())),
    vsize: v.optional(v.pipe(v.number(), v.integer())),
    value: v.optional(AmountStringSchema),
    valueIn: v.optional(AmountStringSchema),
    fees: v.optional(AmountStringSchema),
    hex: v.optional(v.string()),
    rbf: v.optional(v.boolean()),
    coinSpecificData: v.optional(
      v.pipe(v.any(), v.description('Raw blockchain-specific transaction data.')),
    ),
    chainExtraData: v.optional(TxChainExtraDataSchema),
    tokenTransfers: v.optional(v.array(TokenTransferSchema)),
    ethereumSpecific: v.optional(EthereumSpecificSchema),
    addressAliases: v.optional(AddressAliasesSchema),
  }),
  v.metadata({ ref: 'Tx' }),
)

export type Tx = v.InferOutput<typeof TxSchema>

export const FeeStatsSchema = v.pipe(
  v.object({
    txCount: v.pipe(v.number(), v.integer()),
    totalFeesSat: v.optional(AmountStringSchema),
    averageFeePerKb: v.number(),
    decilesFeePerKb: v.array(v.number()),
  }),
  v.metadata({ ref: 'FeeStats' }),
)

export type FeeStats = v.InferOutput<typeof FeeStatsSchema>

export const Erc4626TokenMetadataSchema = v.pipe(
  v.object({
    contract: v.string(),
    name: v.optional(v.string()),
    symbol: v.optional(v.string()),
    decimals: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'Erc4626TokenMetadata' }),
)

export type Erc4626TokenMetadata = v.InferOutput<typeof Erc4626TokenMetadataSchema>

export const Erc4626TokenSchema = v.pipe(
  v.partial(
    v.object({
      asset: Erc4626TokenMetadataSchema,
      share: Erc4626TokenMetadataSchema,
      totalAssets: AmountStringSchema,
      convertToAssets1Share: AmountStringSchema,
      convertToShares1Asset: AmountStringSchema,
      previewDeposit1Asset: AmountStringSchema,
      previewRedeem1Share: AmountStringSchema,
      error: v.string(),
    }),
  ),
  v.metadata({ ref: 'Erc4626Token' }),
)

export type Erc4626Token = v.InferOutput<typeof Erc4626TokenSchema>

export const ContractInfoProtocolsSchema = v.pipe(
  v.partial(v.object({ erc4626: Erc4626TokenSchema })),
  v.metadata({ ref: 'ContractInfoProtocols' }),
)

export type ContractInfoProtocols = v.InferOutput<typeof ContractInfoProtocolsSchema>

export const ContractInfoRatesSchema = v.pipe(
  v.partial(v.object({ baseRate: v.number(), currency: v.string(), secondaryRate: v.number() })),
  v.metadata({ ref: 'ContractInfoRates' }),
)

export type ContractInfoRates = v.InferOutput<typeof ContractInfoRatesSchema>

export const ContractInfoResultSchema = v.pipe(
  v.object({
    type: v.pipe(TokenStandardSchema, v.metadata({ deprecated: true })),
    standard: TokenStandardSchema,
    contract: v.string(),
    name: v.string(),
    symbol: v.string(),
    decimals: v.pipe(v.number(), v.integer()),
    createdInBlock: v.optional(v.pipe(v.number(), v.integer())),
    destructedInBlock: v.optional(v.pipe(v.number(), v.integer())),
    rates: v.optional(ContractInfoRatesSchema),
    protocols: v.optional(ContractInfoProtocolsSchema),
    blockHeight: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'ContractInfoResult' }),
)

export type ContractInfoResult = v.InferOutput<typeof ContractInfoResultSchema>

export const TokenSchema = v.pipe(
  v.object({
    type: v.pipe(TokenStandardSchema, v.metadata({ deprecated: true })),
    standard: TokenStandardSchema,
    name: v.string(),
    path: v.optional(v.string()),
    contract: v.optional(v.string()),
    transfers: v.pipe(v.number(), v.integer()),
    symbol: v.optional(v.string()),
    decimals: v.pipe(v.number(), v.integer()),
    balance: v.optional(AmountStringSchema),
    baseValue: v.optional(v.number()),
    secondaryValue: v.optional(v.number()),
    ids: v.optional(v.array(AmountStringSchema)),
    multiTokenValues: v.optional(v.array(MultiTokenValueSchema)),
    totalReceived: v.optional(AmountStringSchema),
    totalSent: v.optional(AmountStringSchema),
    protocols: v.optional(
      v.pipe(v.array(v.string()), v.description('Indexed protocol identifiers such as erc4626.')),
    ),
  }),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const StakingPoolSchema = v.pipe(
  v.object({
    contract: v.string(),
    name: v.string(),
    pendingBalance: v.optional(AmountStringSchema),
    pendingDepositedBalance: v.optional(AmountStringSchema),
    depositedBalance: v.optional(AmountStringSchema),
    withdrawTotalAmount: v.optional(AmountStringSchema),
    claimableAmount: v.optional(AmountStringSchema),
    restakedReward: v.optional(AmountStringSchema),
    autocompoundBalance: v.optional(AmountStringSchema),
  }),
  v.metadata({ ref: 'StakingPool' }),
)

export type StakingPool = v.InferOutput<typeof StakingPoolSchema>

export const AddressSchema = v.pipe(
  v.object({
    page: v.optional(v.pipe(v.number(), v.integer())),
    totalPages: v.optional(v.pipe(v.number(), v.integer())),
    itemsOnPage: v.optional(v.pipe(v.number(), v.integer())),
    address: v.string(),
    balance: v.optional(AmountStringSchema),
    totalReceived: v.optional(AmountStringSchema),
    totalSent: v.optional(AmountStringSchema),
    unconfirmedBalance: v.optional(AmountStringSchema),
    unconfirmedTxs: v.pipe(v.number(), v.integer()),
    unconfirmedSending: v.optional(AmountStringSchema),
    unconfirmedReceiving: v.optional(AmountStringSchema),
    immatureBalance: v.optional(AmountStringSchema),
    txs: v.pipe(v.number(), v.integer()),
    addrTxCount: v.optional(v.pipe(v.number(), v.integer())),
    nonTokenTxs: v.optional(v.pipe(v.number(), v.integer())),
    internalTxs: v.optional(v.pipe(v.number(), v.integer())),
    transactions: v.optional(v.array(TxSchema)),
    txids: v.optional(v.array(v.string())),
    nonce: v.optional(v.string()),
    confirmedNonce: v.optional(v.string()),
    usedTokens: v.optional(v.pipe(v.number(), v.integer())),
    tokens: v.optional(v.array(TokenSchema)),
    secondaryValue: v.optional(v.number()),
    tokensBaseValue: v.optional(v.number()),
    tokensSecondaryValue: v.optional(v.number()),
    totalBaseValue: v.optional(v.number()),
    totalSecondaryValue: v.optional(v.number()),
    contractInfo: v.optional(ContractInfoResultSchema),
    erc20Contract: v.optional(v.pipe(ContractInfoResultSchema, v.metadata({ deprecated: true }))),
    addressAliases: v.optional(AddressAliasesSchema),
    stakingPools: v.optional(v.array(StakingPoolSchema)),
    chainExtraData: v.optional(AccountChainExtraDataSchema),
  }),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const UtxoSchema = v.pipe(
  v.object({
    txid: v.string(),
    vout: v.pipe(v.number(), v.integer(), v.minValue(0)),
    value: v.optional(AmountStringSchema),
    height: v.optional(v.pipe(v.number(), v.integer())),
    confirmations: v.pipe(v.number(), v.integer(), v.minValue(0)),
    address: v.optional(v.string()),
    path: v.optional(v.string()),
    lockTime: v.optional(v.pipe(v.number(), v.integer())),
    coinbase: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'Utxo' }),
)

export type Utxo = v.InferOutput<typeof UtxoSchema>

export const BalanceHistorySchema = v.pipe(
  v.object({
    time: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    txs: v.pipe(v.number(), v.integer()),
    received: v.optional(AmountStringSchema),
    sent: v.optional(AmountStringSchema),
    sentToSelf: v.optional(AmountStringSchema),
    rates: v.optional(v.record(v.string(), v.number())),
    txid: v.optional(v.string()),
  }),
  v.metadata({ ref: 'BalanceHistory' }),
)

export type BalanceHistory = v.InferOutput<typeof BalanceHistorySchema>

export const BlockSchema = v.pipe(
  v.object({
    page: v.optional(v.pipe(v.number(), v.integer())),
    totalPages: v.optional(v.pipe(v.number(), v.integer())),
    itemsOnPage: v.optional(v.pipe(v.number(), v.integer())),
    hash: v.string(),
    previousBlockHash: v.optional(v.string()),
    nextBlockHash: v.optional(v.string()),
    height: v.pipe(v.number(), v.integer()),
    confirmations: v.pipe(v.number(), v.integer(), v.minValue(0)),
    size: v.optional(v.pipe(v.number(), v.integer())),
    time: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    version: v.optional(v.union([v.string(), v.pipe(v.number(), v.integer())])),
    merkleRoot: v.optional(v.string()),
    nonce: v.optional(v.string()),
    bits: v.optional(v.string()),
    difficulty: v.optional(v.string()),
    tx: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Transaction ids when full transactions are not returned.'),
      ),
    ),
    txCount: v.pipe(v.number(), v.integer()),
    txs: v.optional(
      v.pipe(v.array(TxSchema), v.description('Full transaction details for this page.')),
    ),
    addressAliases: v.optional(AddressAliasesSchema),
  }),
  v.metadata({ ref: 'Block' }),
)

export type Block = v.InferOutput<typeof BlockSchema>

export const BlockRawSchema = v.pipe(v.object({ hex: v.string() }), v.metadata({ ref: 'BlockRaw' }))

export type BlockRaw = v.InferOutput<typeof BlockRawSchema>

export const BlockFiltersSchema = v.pipe(
  v.object({
    P: v.pipe(v.number(), v.integer()),
    M: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    zeroedKey: v.boolean(),
    blockFilters: v.record(v.string(), v.object({ blockHash: v.string(), filter: v.string() })),
  }),
  v.metadata({ ref: 'BlockFilters' }),
)

export type BlockFilters = v.InferOutput<typeof BlockFiltersSchema>

export const BackendInfoSchema = v.pipe(
  v.partial(
    v.object({
      error: v.string(),
      chain: v.string(),
      blocks: v.pipe(v.number(), v.integer()),
      headers: v.pipe(v.number(), v.integer()),
      bestBlockHash: v.string(),
      difficulty: v.string(),
      sizeOnDisk: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      version: v.string(),
      subversion: v.string(),
      protocolVersion: v.string(),
      timeOffset: v.pipe(v.number(), v.integer()),
      warnings: v.string(),
      consensus_version: v.string(),
      consensus: v.pipe(v.any(), v.description('Chain-specific consensus data.')),
    }),
  ),
  v.metadata({ ref: 'BackendInfo' }),
)

export type BackendInfo = v.InferOutput<typeof BackendInfoSchema>

export const InternalStateColumnSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      version: v.pipe(v.number(), v.integer()),
      rows: v.pipe(v.number(), v.integer()),
      keyBytes: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      valueBytes: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      updated: v.string(),
    }),
  ),
  v.metadata({ ref: 'InternalStateColumn' }),
)

export type InternalStateColumn = v.InferOutput<typeof InternalStateColumnSchema>

export const BlockbookInfoSchema = v.pipe(
  v.object({
    coin: v.string(),
    network: v.string(),
    host: v.string(),
    version: v.string(),
    gitCommit: v.string(),
    buildTime: v.string(),
    syncMode: v.boolean(),
    initialSync: v.boolean(),
    inSync: v.boolean(),
    bestHeight: v.pipe(v.number(), v.integer()),
    lastBlockTime: v.optional(v.string()),
    inSyncMempool: v.optional(v.boolean()),
    lastMempoolTime: v.optional(v.string()),
    mempoolSize: v.optional(v.pipe(v.number(), v.integer())),
    decimals: v.pipe(v.number(), v.integer()),
    dbSize: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hasFiatRates: v.optional(v.boolean()),
    hasTokenFiatRates: v.optional(v.boolean()),
    currentFiatRatesTime: v.optional(v.string()),
    historicalFiatRatesTime: v.optional(v.string()),
    historicalTokenFiatRatesTime: v.optional(v.string()),
    supportedStakingPools: v.optional(v.array(v.string())),
    dbSizeFromColumns: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    dbColumns: v.optional(v.array(InternalStateColumnSchema)),
    about: v.string(),
  }),
  v.metadata({ ref: 'BlockbookInfo' }),
)

export type BlockbookInfo = v.InferOutput<typeof BlockbookInfoSchema>

export const SystemInfoSchema = v.pipe(
  v.partial(v.object({ blockbook: BlockbookInfoSchema, backend: BackendInfoSchema })),
  v.metadata({ ref: 'SystemInfo' }),
)

export type SystemInfo = v.InferOutput<typeof SystemInfoSchema>

export const FiatTickerSchema = v.pipe(
  v.object({
    ts: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    rates: v.record(v.string(), v.number()),
    error: v.optional(v.string()),
  }),
  v.metadata({ ref: 'FiatTicker' }),
)

export type FiatTicker = v.InferOutput<typeof FiatTickerSchema>

export const AvailableVsCurrenciesSchema = v.pipe(
  v.object({
    ts: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    available_currencies: v.array(v.string()),
    error: v.optional(v.string()),
  }),
  v.metadata({ ref: 'AvailableVsCurrencies' }),
)

export type AvailableVsCurrencies = v.InferOutput<typeof AvailableVsCurrenciesSchema>

export const WsPrivatePendingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nonces: v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        txids: v.array(v.string()),
      }),
    ),
    v.description(
      'Ethereum-like only: the private (alternative send-tx / relay) transactions the wallet knows are in flight for the queried address. Only nonces drive behavior; txids are reserved for future use. See docs/evm-send.md.',
    ),
  ),
  v.metadata({ ref: 'WsPrivatePending' }),
)

export type WsPrivatePending = v.InferOutput<typeof WsPrivatePendingSchema>

export const WsAccountInfoReqSchema = v.pipe(
  v.object({
    descriptor: v.string(),
    details: v.optional(
      v.picklist(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs']),
    ),
    tokens: v.optional(v.picklist(['derived', 'used', 'nonzero'])),
    protocols: v.optional(v.array(v.string())),
    pageSize: v.optional(v.pipe(v.number(), v.integer())),
    page: v.optional(v.pipe(v.number(), v.integer())),
    from: v.optional(v.pipe(v.number(), v.integer())),
    to: v.optional(v.pipe(v.number(), v.integer())),
    contractFilter: v.optional(v.string()),
    secondaryCurrency: v.optional(v.string()),
    gap: v.optional(v.pipe(v.number(), v.integer())),
    confirmedNonce: v.optional(v.boolean()),
    privatePending: v.optional(WsPrivatePendingSchema),
  }),
  v.metadata({ ref: 'WsAccountInfoReq' }),
)

export type WsAccountInfoReq = v.InferOutput<typeof WsAccountInfoReqSchema>

export const WsContractInfoReqSchema = v.pipe(
  v.object({
    contract: v.string(),
    currency: v.optional(v.string()),
    protocols: v.optional(v.array(v.string())),
  }),
  v.metadata({ ref: 'WsContractInfoReq' }),
)

export type WsContractInfoReq = v.InferOutput<typeof WsContractInfoReqSchema>

export const WsBlockHashReqSchema = v.pipe(
  v.object({ height: v.pipe(v.number(), v.integer(), v.minValue(0)) }),
  v.metadata({ ref: 'WsBlockHashReq' }),
)

export type WsBlockHashReq = v.InferOutput<typeof WsBlockHashReqSchema>

export const WsBlockReqSchema = v.pipe(
  v.object({
    id: v.string(),
    pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(10000))),
    page: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'WsBlockReq' }),
)

export type WsBlockReq = v.InferOutput<typeof WsBlockReqSchema>

export const WsAccountUtxoReqSchema = v.pipe(
  v.object({ descriptor: v.string() }),
  v.metadata({ ref: 'WsAccountUtxoReq' }),
)

export type WsAccountUtxoReq = v.InferOutput<typeof WsAccountUtxoReqSchema>

export const WsBalanceHistoryReqSchema = v.pipe(
  v.object({
    descriptor: v.string(),
    from: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    currencies: v.optional(v.array(v.string())),
    gap: v.optional(v.pipe(v.number(), v.integer())),
    groupBy: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'WsBalanceHistoryReq' }),
)

export type WsBalanceHistoryReq = v.InferOutput<typeof WsBalanceHistoryReqSchema>

export const WsTransactionReqSchema = v.pipe(
  v.object({ txid: v.string() }),
  v.metadata({ ref: 'WsTransactionReq' }),
)

export type WsTransactionReq = v.InferOutput<typeof WsTransactionReqSchema>

export const WsTransactionSpecificReqSchema = v.pipe(
  v.object({ txid: v.string() }),
  v.metadata({ ref: 'WsTransactionSpecificReq' }),
)

export type WsTransactionSpecificReq = v.InferOutput<typeof WsTransactionSpecificReqSchema>

export const WsEstimateFeeReqSchema = v.pipe(
  v.partial(
    v.object({
      blocks: v.array(v.pipe(v.number(), v.integer())),
      specific: v.partial(
        v.looseObject({
          conservative: v.boolean(),
          txsize: v.pipe(v.number(), v.integer()),
          from: v.string(),
          to: v.string(),
          data: v.string(),
          value: v.string(),
          privatePending: WsPrivatePendingSchema,
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'WsEstimateFeeReq' }),
)

export type WsEstimateFeeReq = v.InferOutput<typeof WsEstimateFeeReqSchema>

export const WsSendTransactionReqSchema = v.pipe(
  v.object({ hex: v.optional(v.string()), disableAlternativeRpc: v.optional(v.boolean(), false) }),
  v.metadata({ ref: 'WsSendTransactionReq' }),
)

export type WsSendTransactionReq = v.InferOutput<typeof WsSendTransactionReqSchema>

export const WsMempoolFiltersReqSchema = v.pipe(
  v.object({
    scriptType: v.string(),
    fromTimestamp: v.pipe(v.number(), v.integer()),
    M: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  v.metadata({ ref: 'WsMempoolFiltersReq' }),
)

export type WsMempoolFiltersReq = v.InferOutput<typeof WsMempoolFiltersReqSchema>

export const WsBlockFilterReqSchema = v.pipe(
  v.object({
    scriptType: v.string(),
    blockHash: v.string(),
    M: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  v.metadata({ ref: 'WsBlockFilterReq' }),
)

export type WsBlockFilterReq = v.InferOutput<typeof WsBlockFilterReqSchema>

export const WsBlockFiltersBatchReqSchema = v.pipe(
  v.object({
    scriptType: v.string(),
    bestKnownBlockHash: v.string(),
    pageSize: v.optional(v.pipe(v.number(), v.integer())),
    M: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  v.metadata({ ref: 'WsBlockFiltersBatchReq' }),
)

export type WsBlockFiltersBatchReq = v.InferOutput<typeof WsBlockFiltersBatchReqSchema>

export const WsRpcCallReqSchema = v.pipe(
  v.object({ from: v.optional(v.string()), to: v.string(), data: v.string() }),
  v.metadata({ ref: 'WsRpcCallReq' }),
)

export type WsRpcCallReq = v.InferOutput<typeof WsRpcCallReqSchema>

export const WsSubscribeAddressesReqSchema = v.pipe(
  v.object({ addresses: v.array(v.string()), newBlockTxs: v.optional(v.boolean()) }),
  v.metadata({ ref: 'WsSubscribeAddressesReq' }),
)

export type WsSubscribeAddressesReq = v.InferOutput<typeof WsSubscribeAddressesReqSchema>

export const WsSubscribeFiatRatesReqSchema = v.pipe(
  v.partial(v.object({ currency: v.string(), tokens: v.array(v.string()) })),
  v.metadata({ ref: 'WsSubscribeFiatRatesReq' }),
)

export type WsSubscribeFiatRatesReq = v.InferOutput<typeof WsSubscribeFiatRatesReqSchema>

export const WsCurrentFiatRatesReqSchema = v.pipe(
  v.partial(v.object({ currencies: v.array(v.string()), token: v.string() })),
  v.metadata({ ref: 'WsCurrentFiatRatesReq' }),
)

export type WsCurrentFiatRatesReq = v.InferOutput<typeof WsCurrentFiatRatesReqSchema>

export const WsFiatRatesForTimestampsReqSchema = v.pipe(
  v.object({
    timestamps: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    currencies: v.optional(v.array(v.string())),
    token: v.optional(v.string()),
  }),
  v.metadata({ ref: 'WsFiatRatesForTimestampsReq' }),
)

export type WsFiatRatesForTimestampsReq = v.InferOutput<typeof WsFiatRatesForTimestampsReqSchema>

export const WsFiatRatesTickersListReqSchema = v.pipe(
  v.partial(
    v.object({
      timestamp: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      token: v.string(),
    }),
  ),
  v.metadata({ ref: 'WsFiatRatesTickersListReq' }),
)

export type WsFiatRatesTickersListReq = v.InferOutput<typeof WsFiatRatesTickersListReqSchema>

export const WsRequestSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Client-chosen request id echoed by the response.')),
    method: v.picklist([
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
    params: v.optional(
      v.pipe(
        v.union([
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
          v.pipe(
            v.object({}),
            v.description(
              'Empty parameter object for methods such as getInfo, ping, and unsubscribe methods.',
            ),
          ),
        ]),
        v.description('Method-specific request parameters.'),
      ),
    ),
  }),
  v.metadata({ ref: 'WsRequest' }),
)

export type WsRequest = v.InferOutput<typeof WsRequestSchema>

export const WsBackendInfoSchema = v.pipe(
  v.partial(
    v.object({
      version: v.string(),
      subversion: v.string(),
      consensus_version: v.string(),
      consensus: v.pipe(v.any(), v.description('Chain-specific consensus data.')),
    }),
  ),
  v.metadata({ ref: 'WsBackendInfo' }),
)

export type WsBackendInfo = v.InferOutput<typeof WsBackendInfoSchema>

export const WsInfoResSchema = v.pipe(
  v.object({
    name: v.string(),
    shortcut: v.string(),
    network: v.string(),
    decimals: v.pipe(v.number(), v.integer()),
    version: v.string(),
    bestHeight: v.pipe(v.number(), v.integer()),
    bestHash: v.string(),
    block0Hash: v.string(),
    testnet: v.boolean(),
    backend: WsBackendInfoSchema,
  }),
  v.metadata({ ref: 'WsInfoRes' }),
)

export type WsInfoRes = v.InferOutput<typeof WsInfoResSchema>

export const WsBlockHashResSchema = v.pipe(
  v.object({ hash: v.string() }),
  v.metadata({ ref: 'WsBlockHashRes' }),
)

export type WsBlockHashRes = v.InferOutput<typeof WsBlockHashResSchema>

export const Eip1559FeeSchema = v.pipe(
  v.partial(
    v.object({
      maxFeePerGas: AmountStringSchema,
      maxPriorityFeePerGas: AmountStringSchema,
      minWaitTimeEstimate: v.number(),
      maxWaitTimeEstimate: v.number(),
    }),
  ),
  v.metadata({ ref: 'Eip1559Fee' }),
)

export type Eip1559Fee = v.InferOutput<typeof Eip1559FeeSchema>

export const Eip1559FeesSchema = v.pipe(
  v.partial(
    v.object({
      baseFeePerGas: AmountStringSchema,
      low: Eip1559FeeSchema,
      medium: Eip1559FeeSchema,
      high: Eip1559FeeSchema,
      instant: Eip1559FeeSchema,
      networkCongestion: v.number(),
      latestPriorityFeeRange: v.array(AmountStringSchema),
      historicalPriorityFeeRange: v.array(AmountStringSchema),
      historicalBaseFeeRange: v.array(AmountStringSchema),
      priorityFeeTrend: v.picklist(['up', 'down']),
      baseFeeTrend: v.picklist(['up', 'down']),
    }),
  ),
  v.metadata({ ref: 'Eip1559Fees' }),
)

export type Eip1559Fees = v.InferOutput<typeof Eip1559FeesSchema>

export const WsEstimateFeeResSchema = v.pipe(
  v.partial(
    v.object({
      feePerTx: AmountStringSchema,
      feePerUnit: AmountStringSchema,
      feeLimit: AmountStringSchema,
      eip1559: Eip1559FeesSchema,
    }),
  ),
  v.metadata({ ref: 'WsEstimateFeeRes' }),
)

export type WsEstimateFeeRes = v.InferOutput<typeof WsEstimateFeeResSchema>

export const FiatTickersSchema = v.pipe(
  v.object({ tickers: v.array(FiatTickerSchema) }),
  v.metadata({ ref: 'FiatTickers' }),
)

export type FiatTickers = v.InferOutput<typeof FiatTickersSchema>

export const WsRpcCallResSchema = v.pipe(
  v.object({ data: v.string() }),
  v.metadata({ ref: 'WsRpcCallRes' }),
)

export type WsRpcCallRes = v.InferOutput<typeof WsRpcCallResSchema>

export const MempoolTxidFilterEntriesSchema = v.pipe(
  v.partial(v.object({ entries: v.record(v.string(), v.string()), usedZeroedKey: v.boolean() })),
  v.metadata({ ref: 'MempoolTxidFilterEntries' }),
)

export type MempoolTxidFilterEntries = v.InferOutput<typeof MempoolTxidFilterEntriesSchema>

export const WsErrorDataSchema = v.pipe(
  v.object({ error: v.object({ message: v.string() }) }),
  v.metadata({ ref: 'WsErrorData' }),
)

export type WsErrorData = v.InferOutput<typeof WsErrorDataSchema>

export const WsResponseSchema = v.pipe(
  v.object({
    id: v.string(),
    data: v.pipe(
      v.union([
        WsInfoResSchema,
        WsBlockHashResSchema,
        BlockSchema,
        AddressSchema,
        v.array(UtxoSchema),
        TxSchema,
        WsEstimateFeeResSchema,
        ResultStringResponseSchema,
        FiatTickerSchema,
        FiatTickersSchema,
        AvailableVsCurrenciesSchema,
        WsRpcCallResSchema,
        MempoolTxidFilterEntriesSchema,
        WsErrorDataSchema,
        v.object({}),
      ]),
      v.description('Method-specific result, or WsErrorData on failure.'),
    ),
  }),
  v.metadata({ ref: 'WsResponse' }),
)

export type WsResponse = v.InferOutput<typeof WsResponseSchema>

export const EthereumGasDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        baseFeePerGas: AmountStringSchema,
        blockGasUsed: AmountStringSchema,
        blockGasLimit: AmountStringSchema,
      }),
    ),
    v.description(
      "EVM block-level gas figures pushed with subscribeNewBlock notifications, used by the frontend to deterministically project the next block's EIP-1559 base fee. Decimal strings, omitted for pre-London blocks.\n",
    ),
  ),
  v.metadata({ ref: 'EthereumGasData' }),
)

export type EthereumGasData = v.InferOutput<typeof EthereumGasDataSchema>

export const WsNewBlockSchema = v.pipe(
  v.pipe(
    v.object({
      height: v.number(),
      hash: v.string(),
      evmData: v.pipe(
        v.union([EthereumGasDataSchema, v.null()]),
        v.description('EVM gas data for the EIP-1559 base-fee projection; null on non-EVM chains.'),
      ),
    }),
    v.description('Pushed to subscribeNewBlock subscribers when a new block is connected.'),
  ),
  v.metadata({ ref: 'WsNewBlock' }),
)

export type WsNewBlock = v.InferOutput<typeof WsNewBlockSchema>

export const PageParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 1 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(1),
  ),
)
export const PageSizeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(1),
    v.maxValue(1000),
  ),
)
export const BlockPageSizeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(1),
    v.maxValue(1000),
  ),
)
export const FromHeightParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
  ),
)
export const ToHeightParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
  ),
)
export const DetailsParamsSchema = resolver(
  v.optional(v.picklist(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs']), 'txids'),
)
export const TokensParamsSchema = resolver(
  v.optional(v.picklist(['nonzero', 'used', 'derived']), 'nonzero'),
)
export const FilterParamsSchema = resolver(
  v.union([
    v.picklist(['inputs', 'outputs']),
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  ]),
)
export const ContractFilterParamsSchema = resolver(v.string())
export const ProtocolsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.pipe(v.string(), v.metadata({ examples: ['erc4626'] }))),
  ),
)
export const SecondaryCurrencyParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['usd'] })),
)
export const GapParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
    v.maxValue(10000),
  ),
)
export const ConfirmedNonceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)

export const ErrorResponse = {
  description:
    'Public API error. Public validation errors are HTTP 400; internal errors are HTTP 500.',
  content: {
    'application/json': {
      schema: resolver(ErrorResponseSchema),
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
