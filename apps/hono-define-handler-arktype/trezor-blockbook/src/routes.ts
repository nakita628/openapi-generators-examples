import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LegacyObjectSchema = type('unknown').describe(
  'Legacy Bitcore Insight-compatible payload. Use API V2 for stable typed schemas.',
)

export type LegacyObject = typeof LegacyObjectSchema.infer

export const ErrorResponseSchema = type({
  error: type('string').describe('Human-readable error message.'),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const AmountStringSchema = type('string')
  .and(/^-?[0-9]+$/)
  .describe('Integer amount in the lowest chain denomination, encoded as a string.')

export type AmountString = typeof AmountStringSchema.infer

export const TokenStandardSchema = type(
  "'' | 'XPUBAddress' | 'ERC20' | 'ERC721' | 'ERC1155' | 'BEP20' | 'BEP721' | 'BEP1155' | 'TRC20' | 'TRC721' | 'TRC1155'",
).describe('Token standard name. Empty string means no token standard is known.')

export type TokenStandard = typeof TokenStandardSchema.infer

export const BlockHashResponseSchema = type({ blockHash: 'string' })

export type BlockHashResponse = typeof BlockHashResponseSchema.infer

export const ResultStringResponseSchema = type({
  result: type('string').describe(
    'Result string, usually a decimal amount in chain base currency.',
  ),
})

export type ResultStringResponse = typeof ResultStringResponseSchema.infer

export const SendTransactionResponseSchema = type({
  result: type('string').describe('Broadcast transaction id/hash.'),
})

export type SendTransactionResponse = typeof SendTransactionResponseSchema.infer

export const AddressAliasSchema = type({ 'Type?': 'string', 'Alias?': 'string' })

export type AddressAlias = typeof AddressAliasSchema.infer

export const AddressAliasesSchema = type({ '[string]': AddressAliasSchema })

export type AddressAliases = typeof AddressAliasesSchema.infer

export const MultiTokenValueSchema = type({
  'id?': AmountStringSchema,
  'value?': AmountStringSchema,
})

export type MultiTokenValue = typeof MultiTokenValueSchema.infer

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

export type TokenTransfer = typeof TokenTransferSchema.infer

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

export type Vin = typeof VinSchema.infer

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

export type Vout = typeof VoutSchema.infer

export const EthereumInternalTransferSchema = type({
  type: 'number.integer',
  from: 'string',
  to: 'string',
  'value?': AmountStringSchema,
})

export type EthereumInternalTransfer = typeof EthereumInternalTransferSchema.infer

export const EthereumParsedInputParamSchema = type({ type: 'string', 'values?': 'string[]' })

export type EthereumParsedInputParam = typeof EthereumParsedInputParamSchema.infer

export const EthereumParsedInputDataSchema = type({
  methodId: type('string').describe('First 4 bytes of the input data.'),
  name: type('string').describe('Parsed function name when recognized.'),
  'function?': type('string').describe('Full function signature when recognized.'),
  'params?': type(EthereumParsedInputParamSchema).array(),
  'parsedDataTruncated?': type('boolean').describe(
    'True when input data exceeded the parse-size budget and parameters were not decoded.',
  ),
})

export type EthereumParsedInputData = typeof EthereumParsedInputDataSchema.infer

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

export type EthereumSpecific = typeof EthereumSpecificSchema.infer

export const TxChainExtraDataSchema = type({
  payloadType: type('string').describe(
    'Discriminator for normalized chain-specific payloads, for example tron.',
  ),
  'payload?': 'unknown',
})

export type TxChainExtraData = typeof TxChainExtraDataSchema.infer

export const AccountChainExtraDataSchema = type({ payloadType: 'string', 'payload?': 'unknown' })

export type AccountChainExtraData = typeof AccountChainExtraDataSchema.infer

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

export type Tx = typeof TxSchema.infer

export const FeeStatsSchema = type({
  txCount: 'number.integer',
  'totalFeesSat?': AmountStringSchema,
  averageFeePerKb: 'number',
  decilesFeePerKb: 'number[]',
})

export type FeeStats = typeof FeeStatsSchema.infer

export const Erc4626TokenMetadataSchema = type({
  contract: 'string',
  'name?': 'string',
  'symbol?': 'string',
  decimals: 'number.integer',
})

export type Erc4626TokenMetadata = typeof Erc4626TokenMetadataSchema.infer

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

export type Erc4626Token = typeof Erc4626TokenSchema.infer

export const ContractInfoProtocolsSchema = type({ 'erc4626?': Erc4626TokenSchema })

export type ContractInfoProtocols = typeof ContractInfoProtocolsSchema.infer

export const ContractInfoRatesSchema = type({
  'baseRate?': 'number',
  'currency?': 'string',
  'secondaryRate?': 'number',
})

export type ContractInfoRates = typeof ContractInfoRatesSchema.infer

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

export type ContractInfoResult = typeof ContractInfoResultSchema.infer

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

export type Token = typeof TokenSchema.infer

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

export type StakingPool = typeof StakingPoolSchema.infer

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

export type Address = typeof AddressSchema.infer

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

export type Utxo = typeof UtxoSchema.infer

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

export type BalanceHistory = typeof BalanceHistorySchema.infer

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

export type Block = typeof BlockSchema.infer

export const BlockRawSchema = type({ hex: 'string' })

export type BlockRaw = typeof BlockRawSchema.infer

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

export type BlockFilters = typeof BlockFiltersSchema.infer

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

export type BackendInfo = typeof BackendInfoSchema.infer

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

export type InternalStateColumn = typeof InternalStateColumnSchema.infer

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

export type BlockbookInfo = typeof BlockbookInfoSchema.infer

export const SystemInfoSchema = type({
  'blockbook?': BlockbookInfoSchema,
  'backend?': BackendInfoSchema,
})

export type SystemInfo = typeof SystemInfoSchema.infer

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

export type FiatTicker = typeof FiatTickerSchema.infer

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

export type AvailableVsCurrencies = typeof AvailableVsCurrenciesSchema.infer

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

export type WsPrivatePending = typeof WsPrivatePendingSchema.infer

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

export type WsAccountInfoReq = typeof WsAccountInfoReqSchema.infer

export const WsContractInfoReqSchema = type({
  contract: 'string',
  'currency?': 'string',
  'protocols?': 'string[]',
})

export type WsContractInfoReq = typeof WsContractInfoReqSchema.infer

export const WsBlockHashReqSchema = type({ height: 'number.integer >= 0' })

export type WsBlockHashReq = typeof WsBlockHashReqSchema.infer

export const WsBlockReqSchema = type({
  id: 'string',
  'pageSize?': 'number.integer <= 10000',
  'page?': 'number.integer',
})

export type WsBlockReq = typeof WsBlockReqSchema.infer

export const WsAccountUtxoReqSchema = type({ descriptor: 'string' })

export type WsAccountUtxoReq = typeof WsAccountUtxoReqSchema.infer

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

export type WsBalanceHistoryReq = typeof WsBalanceHistoryReqSchema.infer

export const WsTransactionReqSchema = type({ txid: 'string' })

export type WsTransactionReq = typeof WsTransactionReqSchema.infer

export const WsTransactionSpecificReqSchema = type({ txid: 'string' })

export type WsTransactionSpecificReq = typeof WsTransactionSpecificReqSchema.infer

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

export type WsEstimateFeeReq = typeof WsEstimateFeeReqSchema.infer

export const WsSendTransactionReqSchema = type({
  'hex?': 'string',
  'disableAlternativeRpc?': 'boolean',
})

export type WsSendTransactionReq = typeof WsSendTransactionReqSchema.infer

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

export type WsMempoolFiltersReq = typeof WsMempoolFiltersReqSchema.infer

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

export type WsBlockFilterReq = typeof WsBlockFilterReqSchema.infer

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

export type WsBlockFiltersBatchReq = typeof WsBlockFiltersBatchReqSchema.infer

export const WsRpcCallReqSchema = type({ 'from?': 'string', to: 'string', data: 'string' })

export type WsRpcCallReq = typeof WsRpcCallReqSchema.infer

export const WsSubscribeAddressesReqSchema = type({
  addresses: 'string[]',
  'newBlockTxs?': 'boolean',
})

export type WsSubscribeAddressesReq = typeof WsSubscribeAddressesReqSchema.infer

export const WsSubscribeFiatRatesReqSchema = type({ 'currency?': 'string', 'tokens?': 'string[]' })

export type WsSubscribeFiatRatesReq = typeof WsSubscribeFiatRatesReqSchema.infer

export const WsCurrentFiatRatesReqSchema = type({ 'currencies?': 'string[]', 'token?': 'string' })

export type WsCurrentFiatRatesReq = typeof WsCurrentFiatRatesReqSchema.infer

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

export type WsFiatRatesForTimestampsReq = typeof WsFiatRatesForTimestampsReqSchema.infer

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

export type WsFiatRatesTickersListReq = typeof WsFiatRatesTickersListReqSchema.infer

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

export type WsRequest = typeof WsRequestSchema.infer

export const WsBackendInfoSchema = type({
  'version?': 'string',
  'subversion?': 'string',
  'consensus_version?': 'string',
  'consensus?': type('unknown').describe('Chain-specific consensus data.'),
})

export type WsBackendInfo = typeof WsBackendInfoSchema.infer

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

export type WsInfoRes = typeof WsInfoResSchema.infer

export const WsBlockHashResSchema = type({ hash: 'string' })

export type WsBlockHashRes = typeof WsBlockHashResSchema.infer

export const Eip1559FeeSchema = type({
  'maxFeePerGas?': AmountStringSchema,
  'maxPriorityFeePerGas?': AmountStringSchema,
  'minWaitTimeEstimate?': 'number',
  'maxWaitTimeEstimate?': 'number',
})

export type Eip1559Fee = typeof Eip1559FeeSchema.infer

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

export type Eip1559Fees = typeof Eip1559FeesSchema.infer

export const WsEstimateFeeResSchema = type({
  'feePerTx?': AmountStringSchema,
  'feePerUnit?': AmountStringSchema,
  'feeLimit?': AmountStringSchema,
  'eip1559?': Eip1559FeesSchema,
})

export type WsEstimateFeeRes = typeof WsEstimateFeeResSchema.infer

export const FiatTickersSchema = type({ tickers: type(FiatTickerSchema).array() })

export type FiatTickers = typeof FiatTickersSchema.infer

export const WsRpcCallResSchema = type({ data: 'string' })

export type WsRpcCallRes = typeof WsRpcCallResSchema.infer

export const MempoolTxidFilterEntriesSchema = type({
  'entries?': type({ '[string]': 'string' }),
  'usedZeroedKey?': 'boolean',
})

export type MempoolTxidFilterEntries = typeof MempoolTxidFilterEntriesSchema.infer

export const WsErrorDataSchema = type({ error: type({ message: 'string' }) })

export type WsErrorData = typeof WsErrorDataSchema.infer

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

export type WsResponse = typeof WsResponseSchema.infer

export const EthereumGasDataSchema = type({
  'baseFeePerGas?': AmountStringSchema,
  'blockGasUsed?': AmountStringSchema,
  'blockGasLimit?': AmountStringSchema,
}).describe(
  "EVM block-level gas figures pushed with subscribeNewBlock notifications, used by the frontend to deterministically project the next block's EIP-1559 base fee. Decimal strings, omitted for pre-London blocks.\n",
)

export type EthereumGasData = typeof EthereumGasDataSchema.infer

export const WsNewBlockSchema = type({
  height: 'number',
  hash: 'string',
  evmData: type(EthereumGasDataSchema)
    .or('null')
    .describe('EVM gas data for the EIP-1559 base-fee projection; null on non-EVM chains.'),
}).describe('Pushed to subscribeNewBlock subscribers when a new block is connected.')

export type WsNewBlock = typeof WsNewBlockSchema.infer

export const PageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1')
export const PageSizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 1000')
export const BlockPageSizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 1000')
export const FromHeightParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const ToHeightParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const DetailsParamsSchema = type(
  "'basic' | 'tokens' | 'tokenBalances' | 'txids' | 'txslight' | 'txs'",
)
export const TokensParamsSchema = type("'nonzero' | 'used' | 'derived'")
export const FilterParamsSchema = type('unknown').pipe((data, ctx) => {
  for (const branch of [
    type("'inputs' | 'outputs'"),
    type('string')
      .pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      })
      .to('number.integer >= 0'),
  ]) {
    const out = branch(data)
    if (!(out instanceof type.errors)) return out
  }
  return ctx.error('one of the members')
})
export const ContractFilterParamsSchema = type('string')
export const ProtocolsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const SecondaryCurrencyParamsSchema = type('string')
export const GapParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0 & number.integer <= 10000')
export const ConfirmedNonceParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))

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
  response: { '~standard': SystemInfoSchema['~standard'] },
})

export const getApiIndexHandler = defineHandler({
  response: { '~standard': SystemInfoSchema['~standard'] },
})

export const getApiV2BlockIndexHeightHandler = defineHandler({
  param: {
    '~standard': type({
      height: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': BlockHashResponseSchema['~standard'] },
})

export const getApiV2BlockBlockIdHandler = defineHandler({
  param: { '~standard': type({ blockId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: { '~standard': BlockSchema['~standard'] },
})

export const getApiV2RawblockBlockIdHandler = defineHandler({
  param: { '~standard': type({ blockId: 'string' })['~standard'] },
  response: { '~standard': BlockRawSchema['~standard'] },
})

export const getApiV2BlockFiltersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      scriptType: 'string',
      'lastN?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'to?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': BlockFiltersSchema['~standard'] },
})

export const getApiV2TxTxidHandler = defineHandler({
  param: { '~standard': type({ txid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'spending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': TxSchema['~standard'] },
})

export const getApiV2TxSpecificTxidHandler = defineHandler({
  param: { '~standard': type({ txid: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('Arbitrary chain-specific transaction payload.')[
      '~standard'
    ],
  },
})

export const getApiRawtxTxidHandler = defineHandler({
  param: { '~standard': type({ txid: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV2SendtxHexHandler = defineHandler({
  param: { '~standard': type({ hex: type('string').and(/^[0-9a-fA-F]+$/) })['~standard'] },
  response: { '~standard': SendTransactionResponseSchema['~standard'] },
})

export const postApiV2SendtxIndexHandler = defineHandler({
  response: { '~standard': SendTransactionResponseSchema['~standard'] },
})

export const getApiV2AddressAddressHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'to?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'details?': "'basic' | 'tokens' | 'tokenBalances' | 'txids' | 'txslight' | 'txs'",
      'filter?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'inputs' | 'outputs'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'contract?': 'string',
      'protocols?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'secondary?': 'string',
      'confirmedNonce?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': AddressSchema['~standard'] },
})

export const getApiV2XpubXpubHandler = defineHandler({
  param: { '~standard': type({ xpub: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'to?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'details?': "'basic' | 'tokens' | 'tokenBalances' | 'txids' | 'txslight' | 'txs'",
      'tokens?': "'nonzero' | 'used' | 'derived'",
      'filter?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'inputs' | 'outputs'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'contract?': 'string',
      'protocols?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'secondary?': 'string',
      'gap?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
    })['~standard'],
  },
  response: { '~standard': AddressSchema['~standard'] },
})

export const getApiV2UtxoDescriptorHandler = defineHandler({
  param: { '~standard': type({ descriptor: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'confirmed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'gap?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
    })['~standard'],
  },
  response: { '~standard': type(UtxoSchema).array()['~standard'] },
})

export const getApiV2BalancehistoryDescriptorHandler = defineHandler({
  param: { '~standard': type({ descriptor: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'from?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'to?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fiatcurrency?': 'string',
      'groupBy?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'gap?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
    })['~standard'],
  },
  response: { '~standard': type(BalanceHistorySchema).array()['~standard'] },
})

export const getApiV2ContractContractHandler = defineHandler({
  param: { '~standard': type({ contract: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'currency?': 'string',
      'protocols?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ContractInfoResultSchema['~standard'] },
})

export const getApiV2EstimatefeeBlocksHandler = defineHandler({
  param: {
    '~standard': type({
      blocks: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'conservative?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ResultStringResponseSchema['~standard'] },
})

export const getApiV2FeestatsBlockIdHandler = defineHandler({
  param: { '~standard': type({ blockId: 'string' })['~standard'] },
  response: { '~standard': FeeStatsSchema['~standard'] },
})

export const getApiV2TickersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'currency?': 'string',
      'timestamp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'block?': 'string',
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': FiatTickerSchema['~standard'] },
})

export const getApiV2MultiTickersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      timestamp: type('string').and(/^[0-9]+(,[0-9]+)*$/),
      'currency?': 'string',
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(FiatTickerSchema).array()['~standard'] },
})

export const getApiV2TickersListIndexHandler = defineHandler({
  query: {
    '~standard': type({
      timestamp: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': AvailableVsCurrenciesSchema['~standard'] },
})

export const getApiV1BlockIndexHeightHandler = defineHandler({
  param: {
    '~standard': type({
      height: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': BlockHashResponseSchema['~standard'] },
})

export const getApiV1TxTxidHandler = defineHandler({
  param: { '~standard': type({ txid: 'string' })['~standard'] },
  response: { '~standard': LegacyObjectSchema['~standard'] },
})

export const getApiV1AddressAddressHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': LegacyObjectSchema['~standard'] },
})

export const getApiV1UtxoAddressHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': type(LegacyObjectSchema).array()['~standard'] },
})

export const getApiV1BlockBlockIdHandler = defineHandler({
  param: { '~standard': type({ blockId: 'string' })['~standard'] },
  response: { '~standard': LegacyObjectSchema['~standard'] },
})

export const getApiV1EstimatefeeBlocksHandler = defineHandler({
  param: {
    '~standard': type({
      blocks: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': ResultStringResponseSchema['~standard'] },
})

export const getApiV1SendtxHexHandler = defineHandler({
  param: { '~standard': type({ hex: type('string').and(/^[0-9a-fA-F]+$/) })['~standard'] },
  response: { '~standard': SendTransactionResponseSchema['~standard'] },
})

export const postApiV1SendtxIndexHandler = defineHandler({
  response: { '~standard': SendTransactionResponseSchema['~standard'] },
})

export const getWebsocketHandler = defineHandler({})
