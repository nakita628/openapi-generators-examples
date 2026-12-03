import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const LegacyObjectSchema = Type.Any({
  ref: 'LegacyObject',
  description: 'Legacy Bitcore Insight-compatible payload. Use API V2 for stable typed schemas.',
})

export type LegacyObject = Static<typeof LegacyObjectSchema>

export const ErrorResponseSchema = Type.Object(
  { error: Type.String({ description: 'Human-readable error message.' }) },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const AmountStringSchema = Type.String({
  ref: 'AmountString',
  pattern: '^-?[0-9]+$',
  description: 'Integer amount in the lowest chain denomination, encoded as a string.',
  examples: ['100000000', '17177839694340'],
})

export type AmountString = Static<typeof AmountStringSchema>

export const TokenStandardSchema = Type.Union(
  [
    Type.Literal(''),
    Type.Literal('XPUBAddress'),
    Type.Literal('ERC20'),
    Type.Literal('ERC721'),
    Type.Literal('ERC1155'),
    Type.Literal('BEP20'),
    Type.Literal('BEP721'),
    Type.Literal('BEP1155'),
    Type.Literal('TRC20'),
    Type.Literal('TRC721'),
    Type.Literal('TRC1155'),
  ],
  {
    ref: 'TokenStandard',
    description: 'Token standard name. Empty string means no token standard is known.',
  },
)

export type TokenStandard = Static<typeof TokenStandardSchema>

export const BlockHashResponseSchema = Type.Object(
  { blockHash: Type.String() },
  { ref: 'BlockHashResponse' },
)

export type BlockHashResponse = Static<typeof BlockHashResponseSchema>

export const ResultStringResponseSchema = Type.Object(
  {
    result: Type.String({
      description: 'Result string, usually a decimal amount in chain base currency.',
    }),
  },
  { ref: 'ResultStringResponse' },
)

export type ResultStringResponse = Static<typeof ResultStringResponseSchema>

export const SendTransactionResponseSchema = Type.Object(
  { result: Type.String({ description: 'Broadcast transaction id/hash.' }) },
  { ref: 'SendTransactionResponse' },
)

export type SendTransactionResponse = Static<typeof SendTransactionResponseSchema>

export const AddressAliasSchema = Type.Object(
  { Type: Type.Optional(Type.String()), Alias: Type.Optional(Type.String()) },
  { ref: 'AddressAlias' },
)

export type AddressAlias = Static<typeof AddressAliasSchema>

export const AddressAliasesSchema = Type.Record(Type.String(), AddressAliasSchema, {
  ref: 'AddressAliases',
})

export type AddressAliases = Static<typeof AddressAliasesSchema>

export const MultiTokenValueSchema = Type.Object(
  { id: Type.Optional(AmountStringSchema), value: Type.Optional(AmountStringSchema) },
  { ref: 'MultiTokenValue' },
)

export type MultiTokenValue = Static<typeof MultiTokenValueSchema>

export const TokenTransferSchema = Type.Object(
  {
    type: TokenStandardSchema,
    standard: TokenStandardSchema,
    from: Type.String(),
    to: Type.String(),
    contract: Type.String(),
    name: Type.Optional(Type.String()),
    symbol: Type.Optional(Type.String()),
    decimals: Type.Integer(),
    value: Type.Optional(AmountStringSchema),
    multiTokenValues: Type.Optional(Type.Array(MultiTokenValueSchema)),
  },
  { ref: 'TokenTransfer' },
)

export type TokenTransfer = Static<typeof TokenTransferSchema>

export const VinSchema = Type.Object(
  {
    txid: Type.Optional(Type.String()),
    vout: Type.Optional(Type.Integer({ minimum: 0 })),
    sequence: Type.Optional(Type.Integer()),
    n: Type.Integer({ minimum: 0 }),
    addresses: Type.Optional(Type.Array(Type.String())),
    isAddress: Type.Boolean(),
    isOwn: Type.Optional(Type.Boolean()),
    value: Type.Optional(AmountStringSchema),
    hex: Type.Optional(Type.String()),
    asm: Type.Optional(Type.String()),
    coinbase: Type.Optional(Type.String()),
  },
  { ref: 'Vin' },
)

export type Vin = Static<typeof VinSchema>

export const VoutSchema = Type.Object(
  {
    value: Type.Optional(AmountStringSchema),
    n: Type.Integer({ minimum: 0 }),
    spent: Type.Optional(Type.Boolean()),
    spentTxId: Type.Optional(Type.String()),
    spentIndex: Type.Optional(Type.Integer()),
    spentHeight: Type.Optional(Type.Integer()),
    hex: Type.Optional(Type.String()),
    asm: Type.Optional(Type.String()),
    addresses: Type.Union([Type.Array(Type.String()), Type.Null()]),
    isAddress: Type.Boolean(),
    isOwn: Type.Optional(Type.Boolean()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'Vout' },
)

export type Vout = Static<typeof VoutSchema>

export const EthereumInternalTransferSchema = Type.Object(
  {
    type: Type.Integer(),
    from: Type.String(),
    to: Type.String(),
    value: Type.Optional(AmountStringSchema),
  },
  { ref: 'EthereumInternalTransfer' },
)

export type EthereumInternalTransfer = Static<typeof EthereumInternalTransferSchema>

export const EthereumParsedInputParamSchema = Type.Object(
  { type: Type.String(), values: Type.Optional(Type.Array(Type.String())) },
  { ref: 'EthereumParsedInputParam' },
)

export type EthereumParsedInputParam = Static<typeof EthereumParsedInputParamSchema>

export const EthereumParsedInputDataSchema = Type.Object(
  {
    methodId: Type.String({ description: 'First 4 bytes of the input data.' }),
    name: Type.String({ description: 'Parsed function name when recognized.' }),
    function: Type.Optional(
      Type.String({ description: 'Full function signature when recognized.' }),
    ),
    params: Type.Optional(Type.Array(EthereumParsedInputParamSchema)),
    parsedDataTruncated: Type.Optional(
      Type.Boolean({
        description:
          'True when input data exceeded the parse-size budget and parameters were not decoded.',
      }),
    ),
  },
  { ref: 'EthereumParsedInputData' },
)

export type EthereumParsedInputData = Static<typeof EthereumParsedInputDataSchema>

export const EthereumSpecificSchema = Type.Object(
  {
    type: Type.Optional(Type.Integer()),
    createdContract: Type.Optional(Type.String()),
    status: Type.Integer({ description: '1 success, 0 failed, -1 pending.' }),
    error: Type.Optional(Type.String()),
    nonce: Type.Integer(),
    gasLimit: Type.Optional(Type.Integer()),
    gasUsed: Type.Optional(Type.Integer()),
    gasPrice: Type.Optional(AmountStringSchema),
    effectiveGasPrice: Type.Optional(AmountStringSchema),
    maxPriorityFeePerGas: Type.Optional(AmountStringSchema),
    maxFeePerGas: Type.Optional(AmountStringSchema),
    baseFeePerGas: Type.Optional(AmountStringSchema),
    l1Fee: Type.Optional(Type.Integer()),
    l1FeeScalar: Type.Optional(Type.String()),
    l1GasPrice: Type.Optional(AmountStringSchema),
    l1GasUsed: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.String()),
    parsedData: Type.Optional(EthereumParsedInputDataSchema),
    internalTransfers: Type.Optional(Type.Array(EthereumInternalTransferSchema)),
  },
  { ref: 'EthereumSpecific' },
)

export type EthereumSpecific = Static<typeof EthereumSpecificSchema>

export const TxChainExtraDataSchema = Type.Object(
  {
    payloadType: Type.String({
      description: 'Discriminator for normalized chain-specific payloads, for example tron.',
    }),
    payload: Type.Optional(Type.Any()),
  },
  { ref: 'TxChainExtraData' },
)

export type TxChainExtraData = Static<typeof TxChainExtraDataSchema>

export const AccountChainExtraDataSchema = Type.Object(
  { payloadType: Type.String(), payload: Type.Optional(Type.Any()) },
  { ref: 'AccountChainExtraData' },
)

export type AccountChainExtraData = Static<typeof AccountChainExtraDataSchema>

export const TxSchema = Type.Object(
  {
    txid: Type.String(),
    version: Type.Optional(Type.Integer()),
    lockTime: Type.Optional(Type.Integer()),
    vin: Type.Array(VinSchema),
    vout: Type.Array(VoutSchema),
    blockHash: Type.Optional(Type.String()),
    blockHeight: Type.Integer({ description: '-1 for unconfirmed transactions.' }),
    confirmations: Type.Integer({ minimum: 0 }),
    confirmationETABlocks: Type.Optional(Type.Integer()),
    confirmationETASeconds: Type.Optional(Type.Integer()),
    blockTime: Type.Integer(),
    size: Type.Optional(Type.Integer()),
    vsize: Type.Optional(Type.Integer()),
    value: Type.Optional(AmountStringSchema),
    valueIn: Type.Optional(AmountStringSchema),
    fees: Type.Optional(AmountStringSchema),
    hex: Type.Optional(Type.String()),
    rbf: Type.Optional(Type.Boolean()),
    coinSpecificData: Type.Optional(
      Type.Any({ description: 'Raw blockchain-specific transaction data.' }),
    ),
    chainExtraData: Type.Optional(TxChainExtraDataSchema),
    tokenTransfers: Type.Optional(Type.Array(TokenTransferSchema)),
    ethereumSpecific: Type.Optional(EthereumSpecificSchema),
    addressAliases: Type.Optional(AddressAliasesSchema),
  },
  { ref: 'Tx' },
)

export type Tx = Static<typeof TxSchema>

export const FeeStatsSchema = Type.Object(
  {
    txCount: Type.Integer(),
    totalFeesSat: Type.Optional(AmountStringSchema),
    averageFeePerKb: Type.Number(),
    decilesFeePerKb: Type.Array(Type.Number()),
  },
  { ref: 'FeeStats' },
)

export type FeeStats = Static<typeof FeeStatsSchema>

export const Erc4626TokenMetadataSchema = Type.Object(
  {
    contract: Type.String(),
    name: Type.Optional(Type.String()),
    symbol: Type.Optional(Type.String()),
    decimals: Type.Integer(),
  },
  { ref: 'Erc4626TokenMetadata' },
)

export type Erc4626TokenMetadata = Static<typeof Erc4626TokenMetadataSchema>

export const Erc4626TokenSchema = Type.Object(
  {
    asset: Type.Optional(Erc4626TokenMetadataSchema),
    share: Type.Optional(Erc4626TokenMetadataSchema),
    totalAssets: Type.Optional(AmountStringSchema),
    convertToAssets1Share: Type.Optional(AmountStringSchema),
    convertToShares1Asset: Type.Optional(AmountStringSchema),
    previewDeposit1Asset: Type.Optional(AmountStringSchema),
    previewRedeem1Share: Type.Optional(AmountStringSchema),
    error: Type.Optional(Type.String()),
  },
  { ref: 'Erc4626Token' },
)

export type Erc4626Token = Static<typeof Erc4626TokenSchema>

export const ContractInfoProtocolsSchema = Type.Object(
  { erc4626: Type.Optional(Erc4626TokenSchema) },
  { ref: 'ContractInfoProtocols' },
)

export type ContractInfoProtocols = Static<typeof ContractInfoProtocolsSchema>

export const ContractInfoRatesSchema = Type.Object(
  {
    baseRate: Type.Optional(Type.Number()),
    currency: Type.Optional(Type.String()),
    secondaryRate: Type.Optional(Type.Number()),
  },
  { ref: 'ContractInfoRates' },
)

export type ContractInfoRates = Static<typeof ContractInfoRatesSchema>

export const ContractInfoResultSchema = Type.Object(
  {
    type: TokenStandardSchema,
    standard: TokenStandardSchema,
    contract: Type.String(),
    name: Type.String(),
    symbol: Type.String(),
    decimals: Type.Integer(),
    createdInBlock: Type.Optional(Type.Integer()),
    destructedInBlock: Type.Optional(Type.Integer()),
    rates: Type.Optional(ContractInfoRatesSchema),
    protocols: Type.Optional(ContractInfoProtocolsSchema),
    blockHeight: Type.Integer(),
  },
  { ref: 'ContractInfoResult' },
)

export type ContractInfoResult = Static<typeof ContractInfoResultSchema>

export const TokenSchema = Type.Object(
  {
    type: TokenStandardSchema,
    standard: TokenStandardSchema,
    name: Type.String(),
    path: Type.Optional(Type.String()),
    contract: Type.Optional(Type.String()),
    transfers: Type.Integer(),
    symbol: Type.Optional(Type.String()),
    decimals: Type.Integer(),
    balance: Type.Optional(AmountStringSchema),
    baseValue: Type.Optional(Type.Number()),
    secondaryValue: Type.Optional(Type.Number()),
    ids: Type.Optional(Type.Array(AmountStringSchema)),
    multiTokenValues: Type.Optional(Type.Array(MultiTokenValueSchema)),
    totalReceived: Type.Optional(AmountStringSchema),
    totalSent: Type.Optional(AmountStringSchema),
    protocols: Type.Optional(
      Type.Array(Type.String(), { description: 'Indexed protocol identifiers such as erc4626.' }),
    ),
  },
  { ref: 'Token' },
)

export type Token = Static<typeof TokenSchema>

export const StakingPoolSchema = Type.Object(
  {
    contract: Type.String(),
    name: Type.String(),
    pendingBalance: Type.Optional(AmountStringSchema),
    pendingDepositedBalance: Type.Optional(AmountStringSchema),
    depositedBalance: Type.Optional(AmountStringSchema),
    withdrawTotalAmount: Type.Optional(AmountStringSchema),
    claimableAmount: Type.Optional(AmountStringSchema),
    restakedReward: Type.Optional(AmountStringSchema),
    autocompoundBalance: Type.Optional(AmountStringSchema),
  },
  { ref: 'StakingPool' },
)

export type StakingPool = Static<typeof StakingPoolSchema>

export const AddressSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    totalPages: Type.Optional(Type.Integer()),
    itemsOnPage: Type.Optional(Type.Integer()),
    address: Type.String(),
    balance: Type.Optional(AmountStringSchema),
    totalReceived: Type.Optional(AmountStringSchema),
    totalSent: Type.Optional(AmountStringSchema),
    unconfirmedBalance: Type.Optional(AmountStringSchema),
    unconfirmedTxs: Type.Integer(),
    unconfirmedSending: Type.Optional(AmountStringSchema),
    unconfirmedReceiving: Type.Optional(AmountStringSchema),
    immatureBalance: Type.Optional(AmountStringSchema),
    txs: Type.Integer(),
    addrTxCount: Type.Optional(Type.Integer()),
    nonTokenTxs: Type.Optional(Type.Integer()),
    internalTxs: Type.Optional(Type.Integer()),
    transactions: Type.Optional(Type.Array(TxSchema)),
    txids: Type.Optional(Type.Array(Type.String())),
    nonce: Type.Optional(Type.String()),
    confirmedNonce: Type.Optional(Type.String()),
    usedTokens: Type.Optional(Type.Integer()),
    tokens: Type.Optional(Type.Array(TokenSchema)),
    secondaryValue: Type.Optional(Type.Number()),
    tokensBaseValue: Type.Optional(Type.Number()),
    tokensSecondaryValue: Type.Optional(Type.Number()),
    totalBaseValue: Type.Optional(Type.Number()),
    totalSecondaryValue: Type.Optional(Type.Number()),
    contractInfo: Type.Optional(ContractInfoResultSchema),
    erc20Contract: Type.Optional(ContractInfoResultSchema),
    addressAliases: Type.Optional(AddressAliasesSchema),
    stakingPools: Type.Optional(Type.Array(StakingPoolSchema)),
    chainExtraData: Type.Optional(AccountChainExtraDataSchema),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const UtxoSchema = Type.Object(
  {
    txid: Type.String(),
    vout: Type.Integer({ minimum: 0 }),
    value: Type.Optional(AmountStringSchema),
    height: Type.Optional(Type.Integer()),
    confirmations: Type.Integer({ minimum: 0 }),
    address: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    lockTime: Type.Optional(Type.Integer()),
    coinbase: Type.Optional(Type.Boolean()),
  },
  { ref: 'Utxo' },
)

export type Utxo = Static<typeof UtxoSchema>

export const BalanceHistorySchema = Type.Object(
  {
    time: Type.Integer(),
    txs: Type.Integer(),
    received: Type.Optional(AmountStringSchema),
    sent: Type.Optional(AmountStringSchema),
    sentToSelf: Type.Optional(AmountStringSchema),
    rates: Type.Optional(Type.Record(Type.String(), Type.Number())),
    txid: Type.Optional(Type.String()),
  },
  { ref: 'BalanceHistory' },
)

export type BalanceHistory = Static<typeof BalanceHistorySchema>

export const BlockSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    totalPages: Type.Optional(Type.Integer()),
    itemsOnPage: Type.Optional(Type.Integer()),
    hash: Type.String(),
    previousBlockHash: Type.Optional(Type.String()),
    nextBlockHash: Type.Optional(Type.String()),
    height: Type.Integer(),
    confirmations: Type.Integer({ minimum: 0 }),
    size: Type.Optional(Type.Integer()),
    time: Type.Optional(Type.Integer()),
    version: Type.Optional(Type.Union([Type.String(), Type.Integer()])),
    merkleRoot: Type.Optional(Type.String()),
    nonce: Type.Optional(Type.String()),
    bits: Type.Optional(Type.String()),
    difficulty: Type.Optional(Type.String()),
    tx: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Transaction ids when full transactions are not returned.',
      }),
    ),
    txCount: Type.Integer(),
    txs: Type.Optional(
      Type.Array(TxSchema, { description: 'Full transaction details for this page.' }),
    ),
    addressAliases: Type.Optional(AddressAliasesSchema),
  },
  { ref: 'Block' },
)

export type Block = Static<typeof BlockSchema>

export const BlockRawSchema = Type.Object({ hex: Type.String() }, { ref: 'BlockRaw' })

export type BlockRaw = Static<typeof BlockRawSchema>

export const BlockFiltersSchema = Type.Object(
  {
    P: Type.Integer(),
    M: Type.Integer(),
    zeroedKey: Type.Boolean(),
    blockFilters: Type.Record(
      Type.String(),
      Type.Object({ blockHash: Type.String(), filter: Type.String() }),
    ),
  },
  { ref: 'BlockFilters' },
)

export type BlockFilters = Static<typeof BlockFiltersSchema>

export const BackendInfoSchema = Type.Object(
  {
    error: Type.Optional(Type.String()),
    chain: Type.Optional(Type.String()),
    blocks: Type.Optional(Type.Integer()),
    headers: Type.Optional(Type.Integer()),
    bestBlockHash: Type.Optional(Type.String()),
    difficulty: Type.Optional(Type.String()),
    sizeOnDisk: Type.Optional(Type.Integer()),
    version: Type.Optional(Type.String()),
    subversion: Type.Optional(Type.String()),
    protocolVersion: Type.Optional(Type.String()),
    timeOffset: Type.Optional(Type.Integer()),
    warnings: Type.Optional(Type.String()),
    consensus_version: Type.Optional(Type.String()),
    consensus: Type.Optional(Type.Any({ description: 'Chain-specific consensus data.' })),
  },
  { ref: 'BackendInfo' },
)

export type BackendInfo = Static<typeof BackendInfoSchema>

export const InternalStateColumnSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    version: Type.Optional(Type.Integer()),
    rows: Type.Optional(Type.Integer()),
    keyBytes: Type.Optional(Type.Integer()),
    valueBytes: Type.Optional(Type.Integer()),
    updated: Type.Optional(Type.String()),
  },
  { ref: 'InternalStateColumn' },
)

export type InternalStateColumn = Static<typeof InternalStateColumnSchema>

export const BlockbookInfoSchema = Type.Object(
  {
    coin: Type.String(),
    network: Type.String(),
    host: Type.String(),
    version: Type.String(),
    gitCommit: Type.String(),
    buildTime: Type.String(),
    syncMode: Type.Boolean(),
    initialSync: Type.Boolean(),
    inSync: Type.Boolean(),
    bestHeight: Type.Integer(),
    lastBlockTime: Type.Optional(Type.String()),
    inSyncMempool: Type.Optional(Type.Boolean()),
    lastMempoolTime: Type.Optional(Type.String()),
    mempoolSize: Type.Optional(Type.Integer()),
    decimals: Type.Integer(),
    dbSize: Type.Optional(Type.Integer()),
    hasFiatRates: Type.Optional(Type.Boolean()),
    hasTokenFiatRates: Type.Optional(Type.Boolean()),
    currentFiatRatesTime: Type.Optional(Type.String()),
    historicalFiatRatesTime: Type.Optional(Type.String()),
    historicalTokenFiatRatesTime: Type.Optional(Type.String()),
    supportedStakingPools: Type.Optional(Type.Array(Type.String())),
    dbSizeFromColumns: Type.Optional(Type.Integer()),
    dbColumns: Type.Optional(Type.Array(InternalStateColumnSchema)),
    about: Type.String(),
  },
  { ref: 'BlockbookInfo' },
)

export type BlockbookInfo = Static<typeof BlockbookInfoSchema>

export const SystemInfoSchema = Type.Object(
  { blockbook: Type.Optional(BlockbookInfoSchema), backend: Type.Optional(BackendInfoSchema) },
  { ref: 'SystemInfo' },
)

export type SystemInfo = Static<typeof SystemInfoSchema>

export const FiatTickerSchema = Type.Object(
  {
    ts: Type.Optional(Type.Integer()),
    rates: Type.Record(Type.String(), Type.Number()),
    error: Type.Optional(Type.String()),
  },
  { ref: 'FiatTicker' },
)

export type FiatTicker = Static<typeof FiatTickerSchema>

export const AvailableVsCurrenciesSchema = Type.Object(
  {
    ts: Type.Optional(Type.Integer()),
    available_currencies: Type.Array(Type.String()),
    error: Type.Optional(Type.String()),
  },
  { ref: 'AvailableVsCurrencies' },
)

export type AvailableVsCurrencies = Static<typeof AvailableVsCurrenciesSchema>

export const WsPrivatePendingSchema = Type.Object(
  {
    nonces: Type.Optional(Type.Array(Type.Integer())),
    txids: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'WsPrivatePending',
    description:
      'Ethereum-like only: the private (alternative send-tx / relay) transactions the wallet knows are in flight for the queried address. Only nonces drive behavior; txids are reserved for future use. See docs/evm-send.md.',
  },
)

export type WsPrivatePending = Static<typeof WsPrivatePendingSchema>

export const WsAccountInfoReqSchema = Type.Object(
  {
    descriptor: Type.String(),
    details: Type.Optional(
      Type.Union([
        Type.Literal('basic'),
        Type.Literal('tokens'),
        Type.Literal('tokenBalances'),
        Type.Literal('txids'),
        Type.Literal('txslight'),
        Type.Literal('txs'),
      ]),
    ),
    tokens: Type.Optional(
      Type.Union([Type.Literal('derived'), Type.Literal('used'), Type.Literal('nonzero')]),
    ),
    protocols: Type.Optional(Type.Array(Type.String())),
    pageSize: Type.Optional(Type.Integer()),
    page: Type.Optional(Type.Integer()),
    from: Type.Optional(Type.Integer()),
    to: Type.Optional(Type.Integer()),
    contractFilter: Type.Optional(Type.String()),
    secondaryCurrency: Type.Optional(Type.String()),
    gap: Type.Optional(Type.Integer()),
    confirmedNonce: Type.Optional(Type.Boolean()),
    privatePending: Type.Optional(WsPrivatePendingSchema),
  },
  { ref: 'WsAccountInfoReq' },
)

export type WsAccountInfoReq = Static<typeof WsAccountInfoReqSchema>

export const WsContractInfoReqSchema = Type.Object(
  {
    contract: Type.String(),
    currency: Type.Optional(Type.String()),
    protocols: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'WsContractInfoReq' },
)

export type WsContractInfoReq = Static<typeof WsContractInfoReqSchema>

export const WsBlockHashReqSchema = Type.Object(
  { height: Type.Integer({ minimum: 0 }) },
  { ref: 'WsBlockHashReq' },
)

export type WsBlockHashReq = Static<typeof WsBlockHashReqSchema>

export const WsBlockReqSchema = Type.Object(
  {
    id: Type.String(),
    pageSize: Type.Optional(Type.Integer({ maximum: 10000 })),
    page: Type.Optional(Type.Integer()),
  },
  { ref: 'WsBlockReq' },
)

export type WsBlockReq = Static<typeof WsBlockReqSchema>

export const WsAccountUtxoReqSchema = Type.Object(
  { descriptor: Type.String() },
  { ref: 'WsAccountUtxoReq' },
)

export type WsAccountUtxoReq = Static<typeof WsAccountUtxoReqSchema>

export const WsBalanceHistoryReqSchema = Type.Object(
  {
    descriptor: Type.String(),
    from: Type.Optional(Type.Integer()),
    to: Type.Optional(Type.Integer()),
    currencies: Type.Optional(Type.Array(Type.String())),
    gap: Type.Optional(Type.Integer()),
    groupBy: Type.Optional(Type.Integer()),
  },
  { ref: 'WsBalanceHistoryReq' },
)

export type WsBalanceHistoryReq = Static<typeof WsBalanceHistoryReqSchema>

export const WsTransactionReqSchema = Type.Object(
  { txid: Type.String() },
  { ref: 'WsTransactionReq' },
)

export type WsTransactionReq = Static<typeof WsTransactionReqSchema>

export const WsTransactionSpecificReqSchema = Type.Object(
  { txid: Type.String() },
  { ref: 'WsTransactionSpecificReq' },
)

export type WsTransactionSpecificReq = Static<typeof WsTransactionSpecificReqSchema>

export const WsEstimateFeeReqSchema = Type.Object(
  {
    blocks: Type.Optional(Type.Array(Type.Integer())),
    specific: Type.Optional(
      Type.Object({
        conservative: Type.Optional(Type.Boolean()),
        txsize: Type.Optional(Type.Integer()),
        from: Type.Optional(Type.String()),
        to: Type.Optional(Type.String()),
        data: Type.Optional(Type.String()),
        value: Type.Optional(Type.String()),
        privatePending: Type.Optional(WsPrivatePendingSchema),
      }),
    ),
  },
  { ref: 'WsEstimateFeeReq' },
)

export type WsEstimateFeeReq = Static<typeof WsEstimateFeeReqSchema>

export const WsSendTransactionReqSchema = Type.Object(
  {
    hex: Type.Optional(Type.String()),
    disableAlternativeRpc: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'WsSendTransactionReq' },
)

export type WsSendTransactionReq = Static<typeof WsSendTransactionReqSchema>

export const WsMempoolFiltersReqSchema = Type.Object(
  { scriptType: Type.String(), fromTimestamp: Type.Integer(), M: Type.Optional(Type.Integer()) },
  { ref: 'WsMempoolFiltersReq' },
)

export type WsMempoolFiltersReq = Static<typeof WsMempoolFiltersReqSchema>

export const WsBlockFilterReqSchema = Type.Object(
  { scriptType: Type.String(), blockHash: Type.String(), M: Type.Optional(Type.Integer()) },
  { ref: 'WsBlockFilterReq' },
)

export type WsBlockFilterReq = Static<typeof WsBlockFilterReqSchema>

export const WsBlockFiltersBatchReqSchema = Type.Object(
  {
    scriptType: Type.String(),
    bestKnownBlockHash: Type.String(),
    pageSize: Type.Optional(Type.Integer()),
    M: Type.Optional(Type.Integer()),
  },
  { ref: 'WsBlockFiltersBatchReq' },
)

export type WsBlockFiltersBatchReq = Static<typeof WsBlockFiltersBatchReqSchema>

export const WsRpcCallReqSchema = Type.Object(
  { from: Type.Optional(Type.String()), to: Type.String(), data: Type.String() },
  { ref: 'WsRpcCallReq' },
)

export type WsRpcCallReq = Static<typeof WsRpcCallReqSchema>

export const WsSubscribeAddressesReqSchema = Type.Object(
  { addresses: Type.Array(Type.String()), newBlockTxs: Type.Optional(Type.Boolean()) },
  { ref: 'WsSubscribeAddressesReq' },
)

export type WsSubscribeAddressesReq = Static<typeof WsSubscribeAddressesReqSchema>

export const WsSubscribeFiatRatesReqSchema = Type.Object(
  { currency: Type.Optional(Type.String()), tokens: Type.Optional(Type.Array(Type.String())) },
  { ref: 'WsSubscribeFiatRatesReq' },
)

export type WsSubscribeFiatRatesReq = Static<typeof WsSubscribeFiatRatesReqSchema>

export const WsCurrentFiatRatesReqSchema = Type.Object(
  { currencies: Type.Optional(Type.Array(Type.String())), token: Type.Optional(Type.String()) },
  { ref: 'WsCurrentFiatRatesReq' },
)

export type WsCurrentFiatRatesReq = Static<typeof WsCurrentFiatRatesReqSchema>

export const WsFiatRatesForTimestampsReqSchema = Type.Object(
  {
    timestamps: Type.Array(Type.Integer()),
    currencies: Type.Optional(Type.Array(Type.String())),
    token: Type.Optional(Type.String()),
  },
  { ref: 'WsFiatRatesForTimestampsReq' },
)

export type WsFiatRatesForTimestampsReq = Static<typeof WsFiatRatesForTimestampsReqSchema>

export const WsFiatRatesTickersListReqSchema = Type.Object(
  { timestamp: Type.Optional(Type.Integer()), token: Type.Optional(Type.String()) },
  { ref: 'WsFiatRatesTickersListReq' },
)

export type WsFiatRatesTickersListReq = Static<typeof WsFiatRatesTickersListReqSchema>

export const WsRequestSchema = Type.Object(
  {
    id: Type.String({ description: 'Client-chosen request id echoed by the response.' }),
    method: Type.Union([
      Type.Literal('getAccountInfo'),
      Type.Literal('getContractInfo'),
      Type.Literal('getInfo'),
      Type.Literal('getBlockHash'),
      Type.Literal('getBlock'),
      Type.Literal('getAccountUtxo'),
      Type.Literal('getBalanceHistory'),
      Type.Literal('getTransaction'),
      Type.Literal('getTransactionSpecific'),
      Type.Literal('estimateFee'),
      Type.Literal('longTermFeeRate'),
      Type.Literal('sendTransaction'),
      Type.Literal('getMempoolFilters'),
      Type.Literal('getBlockFilter'),
      Type.Literal('getBlockFiltersBatch'),
      Type.Literal('rpcCall'),
      Type.Literal('subscribeNewBlock'),
      Type.Literal('unsubscribeNewBlock'),
      Type.Literal('subscribeNewTransaction'),
      Type.Literal('unsubscribeNewTransaction'),
      Type.Literal('subscribeAddresses'),
      Type.Literal('unsubscribeAddresses'),
      Type.Literal('subscribeFiatRates'),
      Type.Literal('unsubscribeFiatRates'),
      Type.Literal('ping'),
      Type.Literal('getCurrentFiatRates'),
      Type.Literal('getFiatRatesForTimestamps'),
      Type.Literal('getFiatRatesTickersList'),
    ]),
    params: Type.Optional(
      Type.Union(
        [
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
          Type.Object(
            {},
            {
              description:
                'Empty parameter object for methods such as getInfo, ping, and unsubscribe methods.',
            },
          ),
        ],
        { description: 'Method-specific request parameters.' },
      ),
    ),
  },
  { ref: 'WsRequest' },
)

export type WsRequest = Static<typeof WsRequestSchema>

export const WsBackendInfoSchema = Type.Object(
  {
    version: Type.Optional(Type.String()),
    subversion: Type.Optional(Type.String()),
    consensus_version: Type.Optional(Type.String()),
    consensus: Type.Optional(Type.Any({ description: 'Chain-specific consensus data.' })),
  },
  { ref: 'WsBackendInfo' },
)

export type WsBackendInfo = Static<typeof WsBackendInfoSchema>

export const WsInfoResSchema = Type.Object(
  {
    name: Type.String(),
    shortcut: Type.String(),
    network: Type.String(),
    decimals: Type.Integer(),
    version: Type.String(),
    bestHeight: Type.Integer(),
    bestHash: Type.String(),
    block0Hash: Type.String(),
    testnet: Type.Boolean(),
    backend: WsBackendInfoSchema,
  },
  { ref: 'WsInfoRes' },
)

export type WsInfoRes = Static<typeof WsInfoResSchema>

export const WsBlockHashResSchema = Type.Object({ hash: Type.String() }, { ref: 'WsBlockHashRes' })

export type WsBlockHashRes = Static<typeof WsBlockHashResSchema>

export const Eip1559FeeSchema = Type.Object(
  {
    maxFeePerGas: Type.Optional(AmountStringSchema),
    maxPriorityFeePerGas: Type.Optional(AmountStringSchema),
    minWaitTimeEstimate: Type.Optional(Type.Number()),
    maxWaitTimeEstimate: Type.Optional(Type.Number()),
  },
  { ref: 'Eip1559Fee' },
)

export type Eip1559Fee = Static<typeof Eip1559FeeSchema>

export const Eip1559FeesSchema = Type.Object(
  {
    baseFeePerGas: Type.Optional(AmountStringSchema),
    low: Type.Optional(Eip1559FeeSchema),
    medium: Type.Optional(Eip1559FeeSchema),
    high: Type.Optional(Eip1559FeeSchema),
    instant: Type.Optional(Eip1559FeeSchema),
    networkCongestion: Type.Optional(Type.Number()),
    latestPriorityFeeRange: Type.Optional(Type.Array(AmountStringSchema)),
    historicalPriorityFeeRange: Type.Optional(Type.Array(AmountStringSchema)),
    historicalBaseFeeRange: Type.Optional(Type.Array(AmountStringSchema)),
    priorityFeeTrend: Type.Optional(Type.Union([Type.Literal('up'), Type.Literal('down')])),
    baseFeeTrend: Type.Optional(Type.Union([Type.Literal('up'), Type.Literal('down')])),
  },
  { ref: 'Eip1559Fees' },
)

export type Eip1559Fees = Static<typeof Eip1559FeesSchema>

export const WsEstimateFeeResSchema = Type.Object(
  {
    feePerTx: Type.Optional(AmountStringSchema),
    feePerUnit: Type.Optional(AmountStringSchema),
    feeLimit: Type.Optional(AmountStringSchema),
    eip1559: Type.Optional(Eip1559FeesSchema),
  },
  { ref: 'WsEstimateFeeRes' },
)

export type WsEstimateFeeRes = Static<typeof WsEstimateFeeResSchema>

export const FiatTickersSchema = Type.Object(
  { tickers: Type.Array(FiatTickerSchema) },
  { ref: 'FiatTickers' },
)

export type FiatTickers = Static<typeof FiatTickersSchema>

export const WsRpcCallResSchema = Type.Object({ data: Type.String() }, { ref: 'WsRpcCallRes' })

export type WsRpcCallRes = Static<typeof WsRpcCallResSchema>

export const MempoolTxidFilterEntriesSchema = Type.Object(
  {
    entries: Type.Optional(Type.Record(Type.String(), Type.String())),
    usedZeroedKey: Type.Optional(Type.Boolean()),
  },
  { ref: 'MempoolTxidFilterEntries' },
)

export type MempoolTxidFilterEntries = Static<typeof MempoolTxidFilterEntriesSchema>

export const WsErrorDataSchema = Type.Object(
  { error: Type.Object({ message: Type.String() }) },
  { ref: 'WsErrorData' },
)

export type WsErrorData = Static<typeof WsErrorDataSchema>

export const WsResponseSchema = Type.Object(
  {
    id: Type.String(),
    data: Type.Union(
      [
        WsInfoResSchema,
        WsBlockHashResSchema,
        BlockSchema,
        AddressSchema,
        Type.Array(UtxoSchema),
        TxSchema,
        WsEstimateFeeResSchema,
        ResultStringResponseSchema,
        FiatTickerSchema,
        FiatTickersSchema,
        AvailableVsCurrenciesSchema,
        WsRpcCallResSchema,
        MempoolTxidFilterEntriesSchema,
        WsErrorDataSchema,
        Type.Object({}),
      ],
      { description: 'Method-specific result, or WsErrorData on failure.' },
    ),
  },
  { ref: 'WsResponse' },
)

export type WsResponse = Static<typeof WsResponseSchema>

export const EthereumGasDataSchema = Type.Object(
  {
    baseFeePerGas: Type.Optional(AmountStringSchema),
    blockGasUsed: Type.Optional(AmountStringSchema),
    blockGasLimit: Type.Optional(AmountStringSchema),
  },
  {
    ref: 'EthereumGasData',
    description:
      "EVM block-level gas figures pushed with subscribeNewBlock notifications, used by the frontend to deterministically project the next block's EIP-1559 base fee. Decimal strings, omitted for pre-London blocks.\n",
  },
)

export type EthereumGasData = Static<typeof EthereumGasDataSchema>

export const WsNewBlockSchema = Type.Object(
  {
    height: Type.Number(),
    hash: Type.String(),
    evmData: Type.Union([EthereumGasDataSchema, Type.Null()], {
      description: 'EVM gas data for the EIP-1559 base-fee projection; null on non-EVM chains.',
    }),
  },
  {
    ref: 'WsNewBlock',
    description: 'Pushed to subscribeNewBlock subscribers when a new block is connected.',
  },
)

export type WsNewBlock = Static<typeof WsNewBlockSchema>

export const PageParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const BlockPageSizeParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const FromHeightParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const ToHeightParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const DetailsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)
export const TokensParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('nonzero'), Type.Literal('used'), Type.Literal('derived')], {
        default: 'nonzero',
      }),
    ),
  ),
)
export const FilterParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const ContractFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProtocolsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String({ examples: ['erc4626'] }))),
)
export const SecondaryCurrencyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['usd'] })),
)
export const GapParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const ConfirmedNonceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)

export const ErrorResponse = {
  description:
    'Public API error. Public validation errors are HTTP 400; internal errors are HTTP 500.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
