import { type } from 'arktype'

export const LegacyObjectSchema = type('unknown').describe(
  'Legacy Bitcore Insight-compatible payload. Use API V2 for stable typed schemas.',
)

export type LegacyObjectSchema = typeof LegacyObjectSchema.infer

export const ErrorResponseSchema = type({
  error: type('string').describe('Human-readable error message.'),
})

export type ErrorResponseSchema = typeof ErrorResponseSchema.infer

export const AmountStringSchema = type('string')
  .and(/^-?[0-9]+$/)
  .describe('Integer amount in the lowest chain denomination, encoded as a string.')

export type AmountStringSchema = typeof AmountStringSchema.infer

export const TokenStandardSchema = type(
  "'' | 'XPUBAddress' | 'ERC20' | 'ERC721' | 'ERC1155' | 'BEP20' | 'BEP721' | 'BEP1155' | 'TRC20' | 'TRC721' | 'TRC1155'",
).describe('Token standard name. Empty string means no token standard is known.')

export type TokenStandardSchema = typeof TokenStandardSchema.infer

export const BlockHashResponseSchema = type({ blockHash: 'string' })

export type BlockHashResponseSchema = typeof BlockHashResponseSchema.infer

export const ResultStringResponseSchema = type({
  result: type('string').describe(
    'Result string, usually a decimal amount in chain base currency.',
  ),
})

export type ResultStringResponseSchema = typeof ResultStringResponseSchema.infer

export const SendTransactionResponseSchema = type({
  result: type('string').describe('Broadcast transaction id/hash.'),
})

export type SendTransactionResponseSchema = typeof SendTransactionResponseSchema.infer

export const AddressAliasSchema = type({ 'Type?': 'string', 'Alias?': 'string' })

export type AddressAliasSchema = typeof AddressAliasSchema.infer

export const AddressAliasesSchema = type({ '[string]': AddressAliasSchema })

export type AddressAliasesSchema = typeof AddressAliasesSchema.infer

export const MultiTokenValueSchema = type({
  'id?': AmountStringSchema,
  'value?': AmountStringSchema,
})

export type MultiTokenValueSchema = typeof MultiTokenValueSchema.infer

export const TokenTransferSchema = type({
  type: TokenStandardSchema,
  standard: TokenStandardSchema,
  from: 'string',
  to: 'string',
  contract: 'string',
  'name?': 'string',
  'symbol?': 'string',
  decimals: 'number.integer',
  'value?': AmountStringSchema,
  'multiTokenValues?': type(MultiTokenValueSchema).array(),
})

export type TokenTransferSchema = typeof TokenTransferSchema.infer

export const VinSchema = type({
  'txid?': 'string',
  'vout?': 'number.integer >= 0',
  'sequence?': 'number.integer',
  n: 'number.integer >= 0',
  'addresses?': 'string[]',
  isAddress: 'boolean',
  'isOwn?': 'boolean',
  'value?': AmountStringSchema,
  'hex?': 'string',
  'asm?': 'string',
  'coinbase?': 'string',
})

export type VinSchema = typeof VinSchema.infer

export const VoutSchema = type({
  'value?': AmountStringSchema,
  n: 'number.integer >= 0',
  'spent?': 'boolean',
  'spentTxId?': 'string',
  'spentIndex?': 'number.integer',
  'spentHeight?': 'number.integer',
  'hex?': 'string',
  'asm?': 'string',
  addresses: 'string[] | null',
  isAddress: 'boolean',
  'isOwn?': 'boolean',
  'type?': 'string',
})

export type VoutSchema = typeof VoutSchema.infer

export const EthereumInternalTransferSchema = type({
  type: 'number.integer',
  from: 'string',
  to: 'string',
  'value?': AmountStringSchema,
})

export type EthereumInternalTransferSchema = typeof EthereumInternalTransferSchema.infer

export const EthereumParsedInputParamSchema = type({ type: 'string', 'values?': 'string[]' })

export type EthereumParsedInputParamSchema = typeof EthereumParsedInputParamSchema.infer

export const EthereumParsedInputDataSchema = type({
  methodId: type('string').describe('First 4 bytes of the input data.'),
  name: type('string').describe('Parsed function name when recognized.'),
  'function?': type('string').describe('Full function signature when recognized.'),
  'params?': type(EthereumParsedInputParamSchema).array(),
  'parsedDataTruncated?': type('boolean').describe(
    'True when input data exceeded the parse-size budget and parameters were not decoded.',
  ),
})

export type EthereumParsedInputDataSchema = typeof EthereumParsedInputDataSchema.infer

export const EthereumSpecificSchema = type({
  'type?': 'number.integer',
  'createdContract?': 'string',
  status: type('number.integer').describe('1 success, 0 failed, -1 pending.'),
  'error?': 'string',
  nonce: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'gasLimit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'gasUsed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'gasPrice?': AmountStringSchema,
  'effectiveGasPrice?': AmountStringSchema,
  'maxPriorityFeePerGas?': AmountStringSchema,
  'maxFeePerGas?': AmountStringSchema,
  'baseFeePerGas?': AmountStringSchema,
  'l1Fee?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'l1FeeScalar?': 'string',
  'l1GasPrice?': AmountStringSchema,
  'l1GasUsed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'data?': 'string',
  'parsedData?': EthereumParsedInputDataSchema,
  'internalTransfers?': type(EthereumInternalTransferSchema).array(),
})

export type EthereumSpecificSchema = typeof EthereumSpecificSchema.infer

export const TxChainExtraDataSchema = type({
  payloadType: type('string').describe(
    'Discriminator for normalized chain-specific payloads, for example tron.',
  ),
  'payload?': 'unknown',
})

export type TxChainExtraDataSchema = typeof TxChainExtraDataSchema.infer

export const AccountChainExtraDataSchema = type({ payloadType: 'string', 'payload?': 'unknown' })

export type AccountChainExtraDataSchema = typeof AccountChainExtraDataSchema.infer

export const TxSchema = type({
  txid: 'string',
  'version?': 'number.integer',
  'lockTime?': 'number.integer',
  vin: type(VinSchema).array(),
  vout: type(VoutSchema).array(),
  'blockHash?': 'string',
  blockHeight: type('number.integer').describe('-1 for unconfirmed transactions.'),
  confirmations: 'number.integer >= 0',
  'confirmationETABlocks?': 'number.integer',
  'confirmationETASeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  blockTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'size?': 'number.integer',
  'vsize?': 'number.integer',
  'value?': AmountStringSchema,
  'valueIn?': AmountStringSchema,
  'fees?': AmountStringSchema,
  'hex?': 'string',
  'rbf?': 'boolean',
  'coinSpecificData?': type('unknown').describe('Raw blockchain-specific transaction data.'),
  'chainExtraData?': TxChainExtraDataSchema,
  'tokenTransfers?': type(TokenTransferSchema).array(),
  'ethereumSpecific?': EthereumSpecificSchema,
  'addressAliases?': AddressAliasesSchema,
})

export type TxSchema = typeof TxSchema.infer

export const FeeStatsSchema = type({
  txCount: 'number.integer',
  'totalFeesSat?': AmountStringSchema,
  averageFeePerKb: 'number',
  decilesFeePerKb: 'number[]',
})

export type FeeStatsSchema = typeof FeeStatsSchema.infer

export const Erc4626TokenMetadataSchema = type({
  contract: 'string',
  'name?': 'string',
  'symbol?': 'string',
  decimals: 'number.integer',
})

export type Erc4626TokenMetadataSchema = typeof Erc4626TokenMetadataSchema.infer

export const Erc4626TokenSchema = type({
  'asset?': Erc4626TokenMetadataSchema,
  'share?': Erc4626TokenMetadataSchema,
  'totalAssets?': AmountStringSchema,
  'convertToAssets1Share?': AmountStringSchema,
  'convertToShares1Asset?': AmountStringSchema,
  'previewDeposit1Asset?': AmountStringSchema,
  'previewRedeem1Share?': AmountStringSchema,
  'error?': 'string',
})

export type Erc4626TokenSchema = typeof Erc4626TokenSchema.infer

export const ContractInfoProtocolsSchema = type({ 'erc4626?': Erc4626TokenSchema })

export type ContractInfoProtocolsSchema = typeof ContractInfoProtocolsSchema.infer

export const ContractInfoRatesSchema = type({
  'baseRate?': 'number',
  'currency?': 'string',
  'secondaryRate?': 'number',
})

export type ContractInfoRatesSchema = typeof ContractInfoRatesSchema.infer

export const ContractInfoResultSchema = type({
  type: TokenStandardSchema,
  standard: TokenStandardSchema,
  contract: 'string',
  name: 'string',
  symbol: 'string',
  decimals: 'number.integer',
  'createdInBlock?': 'number.integer',
  'destructedInBlock?': 'number.integer',
  'rates?': ContractInfoRatesSchema,
  'protocols?': ContractInfoProtocolsSchema,
  blockHeight: 'number.integer',
})

export type ContractInfoResultSchema = typeof ContractInfoResultSchema.infer

export const TokenSchema = type({
  type: TokenStandardSchema,
  standard: TokenStandardSchema,
  name: 'string',
  'path?': 'string',
  'contract?': 'string',
  transfers: 'number.integer',
  'symbol?': 'string',
  decimals: 'number.integer',
  'balance?': AmountStringSchema,
  'baseValue?': 'number',
  'secondaryValue?': 'number',
  'ids?': type(AmountStringSchema).array(),
  'multiTokenValues?': type(MultiTokenValueSchema).array(),
  'totalReceived?': AmountStringSchema,
  'totalSent?': AmountStringSchema,
  'protocols?': type('string[]').describe('Indexed protocol identifiers such as erc4626.'),
})

export type TokenSchema = typeof TokenSchema.infer

export const StakingPoolSchema = type({
  contract: 'string',
  name: 'string',
  'pendingBalance?': AmountStringSchema,
  'pendingDepositedBalance?': AmountStringSchema,
  'depositedBalance?': AmountStringSchema,
  'withdrawTotalAmount?': AmountStringSchema,
  'claimableAmount?': AmountStringSchema,
  'restakedReward?': AmountStringSchema,
  'autocompoundBalance?': AmountStringSchema,
})

export type StakingPoolSchema = typeof StakingPoolSchema.infer

export const AddressSchema = type({
  'page?': 'number.integer',
  'totalPages?': 'number.integer',
  'itemsOnPage?': 'number.integer',
  address: 'string',
  'balance?': AmountStringSchema,
  'totalReceived?': AmountStringSchema,
  'totalSent?': AmountStringSchema,
  'unconfirmedBalance?': AmountStringSchema,
  unconfirmedTxs: 'number.integer',
  'unconfirmedSending?': AmountStringSchema,
  'unconfirmedReceiving?': AmountStringSchema,
  'immatureBalance?': AmountStringSchema,
  txs: 'number.integer',
  'addrTxCount?': 'number.integer',
  'nonTokenTxs?': 'number.integer',
  'internalTxs?': 'number.integer',
  'transactions?': type(TxSchema).array(),
  'txids?': 'string[]',
  'nonce?': 'string',
  'confirmedNonce?': 'string',
  'usedTokens?': 'number.integer',
  'tokens?': type(TokenSchema).array(),
  'secondaryValue?': 'number',
  'tokensBaseValue?': 'number',
  'tokensSecondaryValue?': 'number',
  'totalBaseValue?': 'number',
  'totalSecondaryValue?': 'number',
  'contractInfo?': ContractInfoResultSchema,
  'erc20Contract?': ContractInfoResultSchema,
  'addressAliases?': AddressAliasesSchema,
  'stakingPools?': type(StakingPoolSchema).array(),
  'chainExtraData?': AccountChainExtraDataSchema,
})

export type AddressSchema = typeof AddressSchema.infer

export const UtxoSchema = type({
  txid: 'string',
  vout: 'number.integer >= 0',
  'value?': AmountStringSchema,
  'height?': 'number.integer',
  confirmations: 'number.integer >= 0',
  'address?': 'string',
  'path?': 'string',
  'lockTime?': 'number.integer',
  'coinbase?': 'boolean',
})

export type UtxoSchema = typeof UtxoSchema.infer

export const BalanceHistorySchema = type({
  time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  txs: 'number.integer',
  'received?': AmountStringSchema,
  'sent?': AmountStringSchema,
  'sentToSelf?': AmountStringSchema,
  'rates?': type({ '[string]': 'number' }),
  'txid?': 'string',
})

export type BalanceHistorySchema = typeof BalanceHistorySchema.infer

export const BlockSchema = type({
  'page?': 'number.integer',
  'totalPages?': 'number.integer',
  'itemsOnPage?': 'number.integer',
  hash: 'string',
  'previousBlockHash?': 'string',
  'nextBlockHash?': 'string',
  height: 'number.integer',
  confirmations: 'number.integer >= 0',
  'size?': 'number.integer',
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'version?': 'string | number.integer',
  'merkleRoot?': 'string',
  'nonce?': 'string',
  'bits?': 'string',
  'difficulty?': 'string',
  'tx?': type('string[]').describe('Transaction ids when full transactions are not returned.'),
  txCount: 'number.integer',
  'txs?': type(TxSchema).array().describe('Full transaction details for this page.'),
  'addressAliases?': AddressAliasesSchema,
})

export type BlockSchema = typeof BlockSchema.infer

export const BlockRawSchema = type({ hex: 'string' })

export type BlockRawSchema = typeof BlockRawSchema.infer

export const BlockFiltersSchema = type({
  P: 'number.integer',
  M: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  zeroedKey: 'boolean',
  blockFilters: type({ '[string]': type({ blockHash: 'string', filter: 'string' }) }),
})

export type BlockFiltersSchema = typeof BlockFiltersSchema.infer

export const BackendInfoSchema = type({
  'error?': 'string',
  'chain?': 'string',
  'blocks?': 'number.integer',
  'headers?': 'number.integer',
  'bestBlockHash?': 'string',
  'difficulty?': 'string',
  'sizeOnDisk?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'version?': 'string',
  'subversion?': 'string',
  'protocolVersion?': 'string',
  'timeOffset?': 'number.integer',
  'warnings?': 'string',
  'consensus_version?': 'string',
  'consensus?': type('unknown').describe('Chain-specific consensus data.'),
})

export type BackendInfoSchema = typeof BackendInfoSchema.infer

export const InternalStateColumnSchema = type({
  'name?': 'string',
  'version?': 'number.integer',
  'rows?': 'number.integer',
  'keyBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'valueBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updated?': 'string',
})

export type InternalStateColumnSchema = typeof InternalStateColumnSchema.infer

export const BlockbookInfoSchema = type({
  coin: 'string',
  network: 'string',
  host: 'string',
  version: 'string',
  gitCommit: 'string',
  buildTime: 'string',
  syncMode: 'boolean',
  initialSync: 'boolean',
  inSync: 'boolean',
  bestHeight: 'number.integer',
  'lastBlockTime?': 'string',
  'inSyncMempool?': 'boolean',
  'lastMempoolTime?': 'string',
  'mempoolSize?': 'number.integer',
  decimals: 'number.integer',
  'dbSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hasFiatRates?': 'boolean',
  'hasTokenFiatRates?': 'boolean',
  'currentFiatRatesTime?': 'string',
  'historicalFiatRatesTime?': 'string',
  'historicalTokenFiatRatesTime?': 'string',
  'supportedStakingPools?': 'string[]',
  'dbSizeFromColumns?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dbColumns?': type(InternalStateColumnSchema).array(),
  about: 'string',
})

export type BlockbookInfoSchema = typeof BlockbookInfoSchema.infer

export const SystemInfoSchema = type({
  'blockbook?': BlockbookInfoSchema,
  'backend?': BackendInfoSchema,
})

export type SystemInfoSchema = typeof SystemInfoSchema.infer

export const FiatTickerSchema = type({
  'ts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  rates: type({ '[string]': 'number' }),
  'error?': 'string',
})

export type FiatTickerSchema = typeof FiatTickerSchema.infer

export const AvailableVsCurrenciesSchema = type({
  'ts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  available_currencies: 'string[]',
  'error?': 'string',
})

export type AvailableVsCurrenciesSchema = typeof AvailableVsCurrenciesSchema.infer

export const WsPrivatePendingSchema = type({
  'nonces?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'txids?': 'string[]',
}).describe(
  'Ethereum-like only: the private (alternative send-tx / relay) transactions the wallet knows are in flight for the queried address. Only nonces drive behavior; txids are reserved for future use. See docs/evm-send.md.',
)

export type WsPrivatePendingSchema = typeof WsPrivatePendingSchema.infer

export const WsAccountInfoReqSchema = type({
  descriptor: 'string',
  'details?': "'basic' | 'tokens' | 'tokenBalances' | 'txids' | 'txslight' | 'txs'",
  'tokens?': "'derived' | 'used' | 'nonzero'",
  'protocols?': 'string[]',
  'pageSize?': 'number.integer',
  'page?': 'number.integer',
  'from?': 'number.integer',
  'to?': 'number.integer',
  'contractFilter?': 'string',
  'secondaryCurrency?': 'string',
  'gap?': 'number.integer',
  'confirmedNonce?': 'boolean',
  'privatePending?': WsPrivatePendingSchema,
})

export type WsAccountInfoReqSchema = typeof WsAccountInfoReqSchema.infer

export const WsContractInfoReqSchema = type({
  contract: 'string',
  'currency?': 'string',
  'protocols?': 'string[]',
})

export type WsContractInfoReqSchema = typeof WsContractInfoReqSchema.infer

export const WsBlockHashReqSchema = type({ height: 'number.integer >= 0' })

export type WsBlockHashReqSchema = typeof WsBlockHashReqSchema.infer

export const WsBlockReqSchema = type({
  id: 'string',
  'pageSize?': 'number.integer <= 10000',
  'page?': 'number.integer',
})

export type WsBlockReqSchema = typeof WsBlockReqSchema.infer

export const WsAccountUtxoReqSchema = type({ descriptor: 'string' })

export type WsAccountUtxoReqSchema = typeof WsAccountUtxoReqSchema.infer

export const WsBalanceHistoryReqSchema = type({
  descriptor: 'string',
  'from?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'to?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'currencies?': 'string[]',
  'gap?': 'number.integer',
  'groupBy?': 'number.integer',
})

export type WsBalanceHistoryReqSchema = typeof WsBalanceHistoryReqSchema.infer

export const WsTransactionReqSchema = type({ txid: 'string' })

export type WsTransactionReqSchema = typeof WsTransactionReqSchema.infer

export const WsTransactionSpecificReqSchema = type({ txid: 'string' })

export type WsTransactionSpecificReqSchema = typeof WsTransactionSpecificReqSchema.infer

export const WsEstimateFeeReqSchema = type({
  'blocks?': 'number.integer[]',
  'specific?': type({
    'conservative?': 'boolean',
    'txsize?': 'number.integer',
    'from?': 'string',
    'to?': 'string',
    'data?': 'string',
    'value?': 'string',
    'privatePending?': WsPrivatePendingSchema,
    '+': 'delete',
  }),
})

export type WsEstimateFeeReqSchema = typeof WsEstimateFeeReqSchema.infer

export const WsSendTransactionReqSchema = type({
  'hex?': 'string',
  'disableAlternativeRpc?': 'boolean',
})

export type WsSendTransactionReqSchema = typeof WsSendTransactionReqSchema.infer

export const WsMempoolFiltersReqSchema = type({
  scriptType: 'string',
  fromTimestamp: 'number.integer',
  'M?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type WsMempoolFiltersReqSchema = typeof WsMempoolFiltersReqSchema.infer

export const WsBlockFilterReqSchema = type({
  scriptType: 'string',
  blockHash: 'string',
  'M?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type WsBlockFilterReqSchema = typeof WsBlockFilterReqSchema.infer

export const WsBlockFiltersBatchReqSchema = type({
  scriptType: 'string',
  bestKnownBlockHash: 'string',
  'pageSize?': 'number.integer',
  'M?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type WsBlockFiltersBatchReqSchema = typeof WsBlockFiltersBatchReqSchema.infer

export const WsRpcCallReqSchema = type({ 'from?': 'string', to: 'string', data: 'string' })

export type WsRpcCallReqSchema = typeof WsRpcCallReqSchema.infer

export const WsSubscribeAddressesReqSchema = type({
  addresses: 'string[]',
  'newBlockTxs?': 'boolean',
})

export type WsSubscribeAddressesReqSchema = typeof WsSubscribeAddressesReqSchema.infer

export const WsSubscribeFiatRatesReqSchema = type({ 'currency?': 'string', 'tokens?': 'string[]' })

export type WsSubscribeFiatRatesReqSchema = typeof WsSubscribeFiatRatesReqSchema.infer

export const WsCurrentFiatRatesReqSchema = type({ 'currencies?': 'string[]', 'token?': 'string' })

export type WsCurrentFiatRatesReqSchema = typeof WsCurrentFiatRatesReqSchema.infer

export const WsFiatRatesForTimestampsReqSchema = type({
  timestamps: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'currencies?': 'string[]',
  'token?': 'string',
})

export type WsFiatRatesForTimestampsReqSchema = typeof WsFiatRatesForTimestampsReqSchema.infer

export const WsFiatRatesTickersListReqSchema = type({
  'timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'token?': 'string',
})

export type WsFiatRatesTickersListReqSchema = typeof WsFiatRatesTickersListReqSchema.infer

export const WsRequestSchema = type({
  id: type('string').describe('Client-chosen request id echoed by the response.'),
  method: type.enumerated(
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
  ),
  'params?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(WsAccountInfoReqSchema).or(WsContractInfoReqSchema),
                                    ).or(WsBlockHashReqSchema),
                                  ).or(WsBlockReqSchema),
                                ).or(WsAccountUtxoReqSchema),
                              ).or(WsBalanceHistoryReqSchema),
                            ).or(WsTransactionReqSchema),
                          ).or(WsTransactionSpecificReqSchema),
                        ).or(WsEstimateFeeReqSchema),
                      ).or(WsSendTransactionReqSchema),
                    ).or(WsMempoolFiltersReqSchema),
                  ).or(WsBlockFilterReqSchema),
                ).or(WsBlockFiltersBatchReqSchema),
              ).or(WsRpcCallReqSchema),
            ).or(WsSubscribeAddressesReqSchema),
          ).or(WsSubscribeFiatRatesReqSchema),
        ).or(WsCurrentFiatRatesReqSchema),
      ).or(WsFiatRatesForTimestampsReqSchema),
    ).or(WsFiatRatesTickersListReqSchema),
  )
    .or(
      type({}).describe(
        'Empty parameter object for methods such as getInfo, ping, and unsubscribe methods.',
      ),
    )
    .describe('Method-specific request parameters.'),
})

export type WsRequestSchema = typeof WsRequestSchema.infer

export const WsBackendInfoSchema = type({
  'version?': 'string',
  'subversion?': 'string',
  'consensus_version?': 'string',
  'consensus?': type('unknown').describe('Chain-specific consensus data.'),
})

export type WsBackendInfoSchema = typeof WsBackendInfoSchema.infer

export const WsInfoResSchema = type({
  name: 'string',
  shortcut: 'string',
  network: 'string',
  decimals: 'number.integer',
  version: 'string',
  bestHeight: 'number.integer',
  bestHash: 'string',
  block0Hash: 'string',
  testnet: 'boolean',
  backend: WsBackendInfoSchema,
})

export type WsInfoResSchema = typeof WsInfoResSchema.infer

export const WsBlockHashResSchema = type({ hash: 'string' })

export type WsBlockHashResSchema = typeof WsBlockHashResSchema.infer

export const Eip1559FeeSchema = type({
  'maxFeePerGas?': AmountStringSchema,
  'maxPriorityFeePerGas?': AmountStringSchema,
  'minWaitTimeEstimate?': 'number',
  'maxWaitTimeEstimate?': 'number',
})

export type Eip1559FeeSchema = typeof Eip1559FeeSchema.infer

export const Eip1559FeesSchema = type({
  'baseFeePerGas?': AmountStringSchema,
  'low?': Eip1559FeeSchema,
  'medium?': Eip1559FeeSchema,
  'high?': Eip1559FeeSchema,
  'instant?': Eip1559FeeSchema,
  'networkCongestion?': 'number',
  'latestPriorityFeeRange?': type(AmountStringSchema).array(),
  'historicalPriorityFeeRange?': type(AmountStringSchema).array(),
  'historicalBaseFeeRange?': type(AmountStringSchema).array(),
  'priorityFeeTrend?': "'up' | 'down'",
  'baseFeeTrend?': "'up' | 'down'",
})

export type Eip1559FeesSchema = typeof Eip1559FeesSchema.infer

export const WsEstimateFeeResSchema = type({
  'feePerTx?': AmountStringSchema,
  'feePerUnit?': AmountStringSchema,
  'feeLimit?': AmountStringSchema,
  'eip1559?': Eip1559FeesSchema,
})

export type WsEstimateFeeResSchema = typeof WsEstimateFeeResSchema.infer

export const FiatTickersSchema = type({ tickers: type(FiatTickerSchema).array() })

export type FiatTickersSchema = typeof FiatTickersSchema.infer

export const WsRpcCallResSchema = type({ data: 'string' })

export type WsRpcCallResSchema = typeof WsRpcCallResSchema.infer

export const MempoolTxidFilterEntriesSchema = type({
  'entries?': type({ '[string]': 'string' }),
  'usedZeroedKey?': 'boolean',
})

export type MempoolTxidFilterEntriesSchema = typeof MempoolTxidFilterEntriesSchema.infer

export const WsErrorDataSchema = type({ error: type({ message: 'string' }) })

export type WsErrorDataSchema = typeof WsErrorDataSchema.infer

export const WsResponseSchema = type({
  id: 'string',
  data: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(type(WsInfoResSchema).or(WsBlockHashResSchema)).or(BlockSchema),
                        ).or(AddressSchema),
                      ).or(type(UtxoSchema).array()),
                    ).or(TxSchema),
                  ).or(WsEstimateFeeResSchema),
                ).or(ResultStringResponseSchema),
              ).or(FiatTickerSchema),
            ).or(FiatTickersSchema),
          ).or(AvailableVsCurrenciesSchema),
        ).or(WsRpcCallResSchema),
      ).or(MempoolTxidFilterEntriesSchema),
    ).or(WsErrorDataSchema),
  )
    .or(type({}))
    .describe('Method-specific result, or WsErrorData on failure.'),
})

export type WsResponseSchema = typeof WsResponseSchema.infer

export const EthereumGasDataSchema = type({
  'baseFeePerGas?': AmountStringSchema,
  'blockGasUsed?': AmountStringSchema,
  'blockGasLimit?': AmountStringSchema,
}).describe(
  "EVM block-level gas figures pushed with subscribeNewBlock notifications, used by the frontend to deterministically project the next block's EIP-1559 base fee. Decimal strings, omitted for pre-London blocks.\n",
)

export type EthereumGasDataSchema = typeof EthereumGasDataSchema.infer

export const WsNewBlockSchema = type({
  height: 'number',
  hash: 'string',
  evmData: type(EthereumGasDataSchema)
    .or('null')
    .describe('EVM gas data for the EIP-1559 base-fee projection; null on non-EVM chains.'),
}).describe('Pushed to subscribeNewBlock subscribers when a new block is connected.')

export type WsNewBlockSchema = typeof WsNewBlockSchema.infer
