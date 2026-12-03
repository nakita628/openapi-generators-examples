import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LegacyObjectSchema = z
  .any()
  .meta({
    description: 'Legacy Bitcore Insight-compatible payload. Use API V2 for stable typed schemas.',
  })

export type LegacyObject = z.infer<typeof LegacyObjectSchema>

export const ErrorResponseSchema = z.object({
  error: z.string().meta({ description: 'Human-readable error message.' }),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const AmountStringSchema = z
  .string()
  .regex(/^-?[0-9]+$/)
  .meta({
    description: 'Integer amount in the lowest chain denomination, encoded as a string.',
    examples: ['100000000', '17177839694340'],
  })

export type AmountString = z.infer<typeof AmountStringSchema>

export const TokenStandardSchema = z
  .enum([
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
  ])
  .meta({ description: 'Token standard name. Empty string means no token standard is known.' })

export type TokenStandard = z.infer<typeof TokenStandardSchema>

export const BlockHashResponseSchema = z.object({ blockHash: z.string() })

export type BlockHashResponse = z.infer<typeof BlockHashResponseSchema>

export const ResultStringResponseSchema = z.object({
  result: z
    .string()
    .meta({ description: 'Result string, usually a decimal amount in chain base currency.' }),
})

export type ResultStringResponse = z.infer<typeof ResultStringResponseSchema>

export const SendTransactionResponseSchema = z.object({
  result: z.string().meta({ description: 'Broadcast transaction id/hash.' }),
})

export type SendTransactionResponse = z.infer<typeof SendTransactionResponseSchema>

export const AddressAliasSchema = z.object({
  Type: z.string().exactOptional(),
  Alias: z.string().exactOptional(),
})

export type AddressAlias = z.infer<typeof AddressAliasSchema>

export const AddressAliasesSchema = z.record(z.string(), AddressAliasSchema)

export type AddressAliases = z.infer<typeof AddressAliasesSchema>

export const MultiTokenValueSchema = z.object({
  id: AmountStringSchema.exactOptional(),
  value: AmountStringSchema.exactOptional(),
})

export type MultiTokenValue = z.infer<typeof MultiTokenValueSchema>

export const TokenTransferSchema = z.object({
  type: TokenStandardSchema.meta({ deprecated: true }),
  standard: TokenStandardSchema,
  from: z.string(),
  to: z.string(),
  contract: z.string(),
  name: z.string().exactOptional(),
  symbol: z.string().exactOptional(),
  decimals: z.int(),
  value: AmountStringSchema.exactOptional(),
  multiTokenValues: z.array(MultiTokenValueSchema).exactOptional(),
})

export type TokenTransfer = z.infer<typeof TokenTransferSchema>

export const VinSchema = z.object({
  txid: z.string().exactOptional(),
  vout: z.int().min(0).exactOptional(),
  sequence: z.int().exactOptional(),
  n: z.int().min(0),
  addresses: z.array(z.string()).exactOptional(),
  isAddress: z.boolean(),
  isOwn: z.boolean().exactOptional(),
  value: AmountStringSchema.exactOptional(),
  hex: z.string().exactOptional(),
  asm: z.string().exactOptional(),
  coinbase: z.string().exactOptional(),
})

export type Vin = z.infer<typeof VinSchema>

export const VoutSchema = z.object({
  value: AmountStringSchema.exactOptional(),
  n: z.int().min(0),
  spent: z.boolean().exactOptional(),
  spentTxId: z.string().exactOptional(),
  spentIndex: z.int().exactOptional(),
  spentHeight: z.int().exactOptional(),
  hex: z.string().exactOptional(),
  asm: z.string().exactOptional(),
  addresses: z.xor([z.array(z.string()), z.null()]),
  isAddress: z.boolean(),
  isOwn: z.boolean().exactOptional(),
  type: z.string().exactOptional(),
})

export type Vout = z.infer<typeof VoutSchema>

export const EthereumInternalTransferSchema = z.object({
  type: z.int(),
  from: z.string(),
  to: z.string(),
  value: AmountStringSchema.exactOptional(),
})

export type EthereumInternalTransfer = z.infer<typeof EthereumInternalTransferSchema>

export const EthereumParsedInputParamSchema = z.object({
  type: z.string(),
  values: z.array(z.string()).exactOptional(),
})

export type EthereumParsedInputParam = z.infer<typeof EthereumParsedInputParamSchema>

export const EthereumParsedInputDataSchema = z.object({
  methodId: z.string().meta({ description: 'First 4 bytes of the input data.' }),
  name: z.string().meta({ description: 'Parsed function name when recognized.' }),
  function: z
    .string()
    .meta({ description: 'Full function signature when recognized.' })
    .exactOptional(),
  params: z.array(EthereumParsedInputParamSchema).exactOptional(),
  parsedDataTruncated: z
    .boolean()
    .meta({
      description:
        'True when input data exceeded the parse-size budget and parameters were not decoded.',
    })
    .exactOptional(),
})

export type EthereumParsedInputData = z.infer<typeof EthereumParsedInputDataSchema>

export const EthereumSpecificSchema = z.object({
  type: z.int().exactOptional(),
  createdContract: z.string().exactOptional(),
  status: z.int().meta({ description: '1 success, 0 failed, -1 pending.' }),
  error: z.string().exactOptional(),
  nonce: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  gasLimit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  gasUsed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  gasPrice: AmountStringSchema.exactOptional(),
  effectiveGasPrice: AmountStringSchema.exactOptional(),
  maxPriorityFeePerGas: AmountStringSchema.exactOptional(),
  maxFeePerGas: AmountStringSchema.exactOptional(),
  baseFeePerGas: AmountStringSchema.exactOptional(),
  l1Fee: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  l1FeeScalar: z.string().exactOptional(),
  l1GasPrice: AmountStringSchema.exactOptional(),
  l1GasUsed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  data: z.string().exactOptional(),
  parsedData: EthereumParsedInputDataSchema.exactOptional(),
  internalTransfers: z.array(EthereumInternalTransferSchema).exactOptional(),
})

export type EthereumSpecific = z.infer<typeof EthereumSpecificSchema>

export const TxChainExtraDataSchema = z.object({
  payloadType: z
    .string()
    .meta({
      description: 'Discriminator for normalized chain-specific payloads, for example tron.',
    }),
  payload: z.any().exactOptional(),
})

export type TxChainExtraData = z.infer<typeof TxChainExtraDataSchema>

export const AccountChainExtraDataSchema = z.object({
  payloadType: z.string(),
  payload: z.any().exactOptional(),
})

export type AccountChainExtraData = z.infer<typeof AccountChainExtraDataSchema>

export const TxSchema = z.object({
  txid: z.string(),
  version: z.int().exactOptional(),
  lockTime: z.int().exactOptional(),
  vin: z.array(VinSchema),
  vout: z.array(VoutSchema),
  blockHash: z.string().exactOptional(),
  blockHeight: z.int().meta({ description: '-1 for unconfirmed transactions.' }),
  confirmations: z.int().min(0),
  confirmationETABlocks: z.int().exactOptional(),
  confirmationETASeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  blockTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  size: z.int().exactOptional(),
  vsize: z.int().exactOptional(),
  value: AmountStringSchema.exactOptional(),
  valueIn: AmountStringSchema.exactOptional(),
  fees: AmountStringSchema.exactOptional(),
  hex: z.string().exactOptional(),
  rbf: z.boolean().exactOptional(),
  coinSpecificData: z
    .any()
    .meta({ description: 'Raw blockchain-specific transaction data.' })
    .exactOptional(),
  chainExtraData: TxChainExtraDataSchema.exactOptional(),
  tokenTransfers: z.array(TokenTransferSchema).exactOptional(),
  ethereumSpecific: EthereumSpecificSchema.exactOptional(),
  addressAliases: AddressAliasesSchema.exactOptional(),
})

export type Tx = z.infer<typeof TxSchema>

export const FeeStatsSchema = z.object({
  txCount: z.int(),
  totalFeesSat: AmountStringSchema.exactOptional(),
  averageFeePerKb: z.number(),
  decilesFeePerKb: z.array(z.number()),
})

export type FeeStats = z.infer<typeof FeeStatsSchema>

export const Erc4626TokenMetadataSchema = z.object({
  contract: z.string(),
  name: z.string().exactOptional(),
  symbol: z.string().exactOptional(),
  decimals: z.int(),
})

export type Erc4626TokenMetadata = z.infer<typeof Erc4626TokenMetadataSchema>

export const Erc4626TokenSchema = z.object({
  asset: Erc4626TokenMetadataSchema.exactOptional(),
  share: Erc4626TokenMetadataSchema.exactOptional(),
  totalAssets: AmountStringSchema.exactOptional(),
  convertToAssets1Share: AmountStringSchema.exactOptional(),
  convertToShares1Asset: AmountStringSchema.exactOptional(),
  previewDeposit1Asset: AmountStringSchema.exactOptional(),
  previewRedeem1Share: AmountStringSchema.exactOptional(),
  error: z.string().exactOptional(),
})

export type Erc4626Token = z.infer<typeof Erc4626TokenSchema>

export const ContractInfoProtocolsSchema = z.object({ erc4626: Erc4626TokenSchema.exactOptional() })

export type ContractInfoProtocols = z.infer<typeof ContractInfoProtocolsSchema>

export const ContractInfoRatesSchema = z.object({
  baseRate: z.number().exactOptional(),
  currency: z.string().exactOptional(),
  secondaryRate: z.number().exactOptional(),
})

export type ContractInfoRates = z.infer<typeof ContractInfoRatesSchema>

export const ContractInfoResultSchema = z.object({
  type: TokenStandardSchema.meta({ deprecated: true }),
  standard: TokenStandardSchema,
  contract: z.string(),
  name: z.string(),
  symbol: z.string(),
  decimals: z.int(),
  createdInBlock: z.int().exactOptional(),
  destructedInBlock: z.int().exactOptional(),
  rates: ContractInfoRatesSchema.exactOptional(),
  protocols: ContractInfoProtocolsSchema.exactOptional(),
  blockHeight: z.int(),
})

export type ContractInfoResult = z.infer<typeof ContractInfoResultSchema>

export const TokenSchema = z.object({
  type: TokenStandardSchema.meta({ deprecated: true }),
  standard: TokenStandardSchema,
  name: z.string(),
  path: z.string().exactOptional(),
  contract: z.string().exactOptional(),
  transfers: z.int(),
  symbol: z.string().exactOptional(),
  decimals: z.int(),
  balance: AmountStringSchema.exactOptional(),
  baseValue: z.number().exactOptional(),
  secondaryValue: z.number().exactOptional(),
  ids: z.array(AmountStringSchema).exactOptional(),
  multiTokenValues: z.array(MultiTokenValueSchema).exactOptional(),
  totalReceived: AmountStringSchema.exactOptional(),
  totalSent: AmountStringSchema.exactOptional(),
  protocols: z
    .array(z.string())
    .meta({ description: 'Indexed protocol identifiers such as erc4626.' })
    .exactOptional(),
})

export type Token = z.infer<typeof TokenSchema>

export const StakingPoolSchema = z.object({
  contract: z.string(),
  name: z.string(),
  pendingBalance: AmountStringSchema.exactOptional(),
  pendingDepositedBalance: AmountStringSchema.exactOptional(),
  depositedBalance: AmountStringSchema.exactOptional(),
  withdrawTotalAmount: AmountStringSchema.exactOptional(),
  claimableAmount: AmountStringSchema.exactOptional(),
  restakedReward: AmountStringSchema.exactOptional(),
  autocompoundBalance: AmountStringSchema.exactOptional(),
})

export type StakingPool = z.infer<typeof StakingPoolSchema>

export const AddressSchema = z.object({
  page: z.int().exactOptional(),
  totalPages: z.int().exactOptional(),
  itemsOnPage: z.int().exactOptional(),
  address: z.string(),
  balance: AmountStringSchema.exactOptional(),
  totalReceived: AmountStringSchema.exactOptional(),
  totalSent: AmountStringSchema.exactOptional(),
  unconfirmedBalance: AmountStringSchema.exactOptional(),
  unconfirmedTxs: z.int(),
  unconfirmedSending: AmountStringSchema.exactOptional(),
  unconfirmedReceiving: AmountStringSchema.exactOptional(),
  immatureBalance: AmountStringSchema.exactOptional(),
  txs: z.int(),
  addrTxCount: z.int().exactOptional(),
  nonTokenTxs: z.int().exactOptional(),
  internalTxs: z.int().exactOptional(),
  transactions: z.array(TxSchema).exactOptional(),
  txids: z.array(z.string()).exactOptional(),
  nonce: z.string().exactOptional(),
  confirmedNonce: z.string().exactOptional(),
  usedTokens: z.int().exactOptional(),
  tokens: z.array(TokenSchema).exactOptional(),
  secondaryValue: z.number().exactOptional(),
  tokensBaseValue: z.number().exactOptional(),
  tokensSecondaryValue: z.number().exactOptional(),
  totalBaseValue: z.number().exactOptional(),
  totalSecondaryValue: z.number().exactOptional(),
  contractInfo: ContractInfoResultSchema.exactOptional(),
  erc20Contract: ContractInfoResultSchema.meta({ deprecated: true }).exactOptional(),
  addressAliases: AddressAliasesSchema.exactOptional(),
  stakingPools: z.array(StakingPoolSchema).exactOptional(),
  chainExtraData: AccountChainExtraDataSchema.exactOptional(),
})

export type Address = z.infer<typeof AddressSchema>

export const UtxoSchema = z.object({
  txid: z.string(),
  vout: z.int().min(0),
  value: AmountStringSchema.exactOptional(),
  height: z.int().exactOptional(),
  confirmations: z.int().min(0),
  address: z.string().exactOptional(),
  path: z.string().exactOptional(),
  lockTime: z.int().exactOptional(),
  coinbase: z.boolean().exactOptional(),
})

export type Utxo = z.infer<typeof UtxoSchema>

export const BalanceHistorySchema = z.object({
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  txs: z.int(),
  received: AmountStringSchema.exactOptional(),
  sent: AmountStringSchema.exactOptional(),
  sentToSelf: AmountStringSchema.exactOptional(),
  rates: z.record(z.string(), z.number()).exactOptional(),
  txid: z.string().exactOptional(),
})

export type BalanceHistory = z.infer<typeof BalanceHistorySchema>

export const BlockSchema = z.object({
  page: z.int().exactOptional(),
  totalPages: z.int().exactOptional(),
  itemsOnPage: z.int().exactOptional(),
  hash: z.string(),
  previousBlockHash: z.string().exactOptional(),
  nextBlockHash: z.string().exactOptional(),
  height: z.int(),
  confirmations: z.int().min(0),
  size: z.int().exactOptional(),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  version: z.xor([z.string(), z.int()]).exactOptional(),
  merkleRoot: z.string().exactOptional(),
  nonce: z.string().exactOptional(),
  bits: z.string().exactOptional(),
  difficulty: z.string().exactOptional(),
  tx: z
    .array(z.string())
    .meta({ description: 'Transaction ids when full transactions are not returned.' })
    .exactOptional(),
  txCount: z.int(),
  txs: z
    .array(TxSchema)
    .meta({ description: 'Full transaction details for this page.' })
    .exactOptional(),
  addressAliases: AddressAliasesSchema.exactOptional(),
})

export type Block = z.infer<typeof BlockSchema>

export const BlockRawSchema = z.object({ hex: z.string() })

export type BlockRaw = z.infer<typeof BlockRawSchema>

export const BlockFiltersSchema = z.object({
  P: z.int(),
  M: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  zeroedKey: z.boolean(),
  blockFilters: z.record(z.string(), z.object({ blockHash: z.string(), filter: z.string() })),
})

export type BlockFilters = z.infer<typeof BlockFiltersSchema>

export const BackendInfoSchema = z.object({
  error: z.string().exactOptional(),
  chain: z.string().exactOptional(),
  blocks: z.int().exactOptional(),
  headers: z.int().exactOptional(),
  bestBlockHash: z.string().exactOptional(),
  difficulty: z.string().exactOptional(),
  sizeOnDisk: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  version: z.string().exactOptional(),
  subversion: z.string().exactOptional(),
  protocolVersion: z.string().exactOptional(),
  timeOffset: z.int().exactOptional(),
  warnings: z.string().exactOptional(),
  consensus_version: z.string().exactOptional(),
  consensus: z.any().meta({ description: 'Chain-specific consensus data.' }).exactOptional(),
})

export type BackendInfo = z.infer<typeof BackendInfoSchema>

export const InternalStateColumnSchema = z.object({
  name: z.string().exactOptional(),
  version: z.int().exactOptional(),
  rows: z.int().exactOptional(),
  keyBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  valueBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  updated: z.string().exactOptional(),
})

export type InternalStateColumn = z.infer<typeof InternalStateColumnSchema>

export const BlockbookInfoSchema = z.object({
  coin: z.string(),
  network: z.string(),
  host: z.string(),
  version: z.string(),
  gitCommit: z.string(),
  buildTime: z.string(),
  syncMode: z.boolean(),
  initialSync: z.boolean(),
  inSync: z.boolean(),
  bestHeight: z.int(),
  lastBlockTime: z.string().exactOptional(),
  inSyncMempool: z.boolean().exactOptional(),
  lastMempoolTime: z.string().exactOptional(),
  mempoolSize: z.int().exactOptional(),
  decimals: z.int(),
  dbSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  hasFiatRates: z.boolean().exactOptional(),
  hasTokenFiatRates: z.boolean().exactOptional(),
  currentFiatRatesTime: z.string().exactOptional(),
  historicalFiatRatesTime: z.string().exactOptional(),
  historicalTokenFiatRatesTime: z.string().exactOptional(),
  supportedStakingPools: z.array(z.string()).exactOptional(),
  dbSizeFromColumns: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dbColumns: z.array(InternalStateColumnSchema).exactOptional(),
  about: z.string(),
})

export type BlockbookInfo = z.infer<typeof BlockbookInfoSchema>

export const SystemInfoSchema = z.object({
  blockbook: BlockbookInfoSchema.exactOptional(),
  backend: BackendInfoSchema.exactOptional(),
})

export type SystemInfo = z.infer<typeof SystemInfoSchema>

export const FiatTickerSchema = z.object({
  ts: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  rates: z.record(z.string(), z.number()),
  error: z.string().exactOptional(),
})

export type FiatTicker = z.infer<typeof FiatTickerSchema>

export const AvailableVsCurrenciesSchema = z.object({
  ts: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  available_currencies: z.array(z.string()),
  error: z.string().exactOptional(),
})

export type AvailableVsCurrencies = z.infer<typeof AvailableVsCurrenciesSchema>

export const WsPrivatePendingSchema = z
  .object({
    nonces: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    txids: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'Ethereum-like only: the private (alternative send-tx / relay) transactions the wallet knows are in flight for the queried address. Only nonces drive behavior; txids are reserved for future use. See docs/evm-send.md.',
  })

export type WsPrivatePending = z.infer<typeof WsPrivatePendingSchema>

export const WsAccountInfoReqSchema = z.object({
  descriptor: z.string(),
  details: z.enum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs']).exactOptional(),
  tokens: z.enum(['derived', 'used', 'nonzero']).exactOptional(),
  protocols: z.array(z.string()).exactOptional(),
  pageSize: z.int().exactOptional(),
  page: z.int().exactOptional(),
  from: z.int().exactOptional(),
  to: z.int().exactOptional(),
  contractFilter: z.string().exactOptional(),
  secondaryCurrency: z.string().exactOptional(),
  gap: z.int().exactOptional(),
  confirmedNonce: z.boolean().exactOptional(),
  privatePending: WsPrivatePendingSchema.exactOptional(),
})

export type WsAccountInfoReq = z.infer<typeof WsAccountInfoReqSchema>

export const WsContractInfoReqSchema = z.object({
  contract: z.string(),
  currency: z.string().exactOptional(),
  protocols: z.array(z.string()).exactOptional(),
})

export type WsContractInfoReq = z.infer<typeof WsContractInfoReqSchema>

export const WsBlockHashReqSchema = z.object({ height: z.int().min(0) })

export type WsBlockHashReq = z.infer<typeof WsBlockHashReqSchema>

export const WsBlockReqSchema = z.object({
  id: z.string(),
  pageSize: z.int().max(10000).exactOptional(),
  page: z.int().exactOptional(),
})

export type WsBlockReq = z.infer<typeof WsBlockReqSchema>

export const WsAccountUtxoReqSchema = z.object({ descriptor: z.string() })

export type WsAccountUtxoReq = z.infer<typeof WsAccountUtxoReqSchema>

export const WsBalanceHistoryReqSchema = z.object({
  descriptor: z.string(),
  from: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  to: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  currencies: z.array(z.string()).exactOptional(),
  gap: z.int().exactOptional(),
  groupBy: z.int().exactOptional(),
})

export type WsBalanceHistoryReq = z.infer<typeof WsBalanceHistoryReqSchema>

export const WsTransactionReqSchema = z.object({ txid: z.string() })

export type WsTransactionReq = z.infer<typeof WsTransactionReqSchema>

export const WsTransactionSpecificReqSchema = z.object({ txid: z.string() })

export type WsTransactionSpecificReq = z.infer<typeof WsTransactionSpecificReqSchema>

export const WsEstimateFeeReqSchema = z.object({
  blocks: z.array(z.int()).exactOptional(),
  specific: z
    .looseObject({
      conservative: z.boolean().exactOptional(),
      txsize: z.int().exactOptional(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
      data: z.string().exactOptional(),
      value: z.string().exactOptional(),
      privatePending: WsPrivatePendingSchema.exactOptional(),
    })
    .exactOptional(),
})

export type WsEstimateFeeReq = z.infer<typeof WsEstimateFeeReqSchema>

export const WsSendTransactionReqSchema = z.object({
  hex: z.string().exactOptional(),
  disableAlternativeRpc: z.boolean().default(false).exactOptional(),
})

export type WsSendTransactionReq = z.infer<typeof WsSendTransactionReqSchema>

export const WsMempoolFiltersReqSchema = z.object({
  scriptType: z.string(),
  fromTimestamp: z.int(),
  M: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type WsMempoolFiltersReq = z.infer<typeof WsMempoolFiltersReqSchema>

export const WsBlockFilterReqSchema = z.object({
  scriptType: z.string(),
  blockHash: z.string(),
  M: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type WsBlockFilterReq = z.infer<typeof WsBlockFilterReqSchema>

export const WsBlockFiltersBatchReqSchema = z.object({
  scriptType: z.string(),
  bestKnownBlockHash: z.string(),
  pageSize: z.int().exactOptional(),
  M: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type WsBlockFiltersBatchReq = z.infer<typeof WsBlockFiltersBatchReqSchema>

export const WsRpcCallReqSchema = z.object({
  from: z.string().exactOptional(),
  to: z.string(),
  data: z.string(),
})

export type WsRpcCallReq = z.infer<typeof WsRpcCallReqSchema>

export const WsSubscribeAddressesReqSchema = z.object({
  addresses: z.array(z.string()),
  newBlockTxs: z.boolean().exactOptional(),
})

export type WsSubscribeAddressesReq = z.infer<typeof WsSubscribeAddressesReqSchema>

export const WsSubscribeFiatRatesReqSchema = z.object({
  currency: z.string().exactOptional(),
  tokens: z.array(z.string()).exactOptional(),
})

export type WsSubscribeFiatRatesReq = z.infer<typeof WsSubscribeFiatRatesReqSchema>

export const WsCurrentFiatRatesReqSchema = z.object({
  currencies: z.array(z.string()).exactOptional(),
  token: z.string().exactOptional(),
})

export type WsCurrentFiatRatesReq = z.infer<typeof WsCurrentFiatRatesReqSchema>

export const WsFiatRatesForTimestampsReqSchema = z.object({
  timestamps: z.array(
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
  currencies: z.array(z.string()).exactOptional(),
  token: z.string().exactOptional(),
})

export type WsFiatRatesForTimestampsReq = z.infer<typeof WsFiatRatesForTimestampsReqSchema>

export const WsFiatRatesTickersListReqSchema = z.object({
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  token: z.string().exactOptional(),
})

export type WsFiatRatesTickersListReq = z.infer<typeof WsFiatRatesTickersListReqSchema>

export const WsRequestSchema = z.object({
  id: z.string().meta({ description: 'Client-chosen request id echoed by the response.' }),
  method: z.enum([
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
  params: z
    .xor([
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
      z
        .object({})
        .meta({
          description:
            'Empty parameter object for methods such as getInfo, ping, and unsubscribe methods.',
        }),
    ])
    .meta({ description: 'Method-specific request parameters.' })
    .exactOptional(),
})

export type WsRequest = z.infer<typeof WsRequestSchema>

export const WsBackendInfoSchema = z.object({
  version: z.string().exactOptional(),
  subversion: z.string().exactOptional(),
  consensus_version: z.string().exactOptional(),
  consensus: z.any().meta({ description: 'Chain-specific consensus data.' }).exactOptional(),
})

export type WsBackendInfo = z.infer<typeof WsBackendInfoSchema>

export const WsInfoResSchema = z.object({
  name: z.string(),
  shortcut: z.string(),
  network: z.string(),
  decimals: z.int(),
  version: z.string(),
  bestHeight: z.int(),
  bestHash: z.string(),
  block0Hash: z.string(),
  testnet: z.boolean(),
  backend: WsBackendInfoSchema,
})

export type WsInfoRes = z.infer<typeof WsInfoResSchema>

export const WsBlockHashResSchema = z.object({ hash: z.string() })

export type WsBlockHashRes = z.infer<typeof WsBlockHashResSchema>

export const Eip1559FeeSchema = z.object({
  maxFeePerGas: AmountStringSchema.exactOptional(),
  maxPriorityFeePerGas: AmountStringSchema.exactOptional(),
  minWaitTimeEstimate: z.number().exactOptional(),
  maxWaitTimeEstimate: z.number().exactOptional(),
})

export type Eip1559Fee = z.infer<typeof Eip1559FeeSchema>

export const Eip1559FeesSchema = z.object({
  baseFeePerGas: AmountStringSchema.exactOptional(),
  low: Eip1559FeeSchema.exactOptional(),
  medium: Eip1559FeeSchema.exactOptional(),
  high: Eip1559FeeSchema.exactOptional(),
  instant: Eip1559FeeSchema.exactOptional(),
  networkCongestion: z.number().exactOptional(),
  latestPriorityFeeRange: z.array(AmountStringSchema).exactOptional(),
  historicalPriorityFeeRange: z.array(AmountStringSchema).exactOptional(),
  historicalBaseFeeRange: z.array(AmountStringSchema).exactOptional(),
  priorityFeeTrend: z.enum(['up', 'down']).exactOptional(),
  baseFeeTrend: z.enum(['up', 'down']).exactOptional(),
})

export type Eip1559Fees = z.infer<typeof Eip1559FeesSchema>

export const WsEstimateFeeResSchema = z.object({
  feePerTx: AmountStringSchema.exactOptional(),
  feePerUnit: AmountStringSchema.exactOptional(),
  feeLimit: AmountStringSchema.exactOptional(),
  eip1559: Eip1559FeesSchema.exactOptional(),
})

export type WsEstimateFeeRes = z.infer<typeof WsEstimateFeeResSchema>

export const FiatTickersSchema = z.object({ tickers: z.array(FiatTickerSchema) })

export type FiatTickers = z.infer<typeof FiatTickersSchema>

export const WsRpcCallResSchema = z.object({ data: z.string() })

export type WsRpcCallRes = z.infer<typeof WsRpcCallResSchema>

export const MempoolTxidFilterEntriesSchema = z.object({
  entries: z.record(z.string(), z.string()).exactOptional(),
  usedZeroedKey: z.boolean().exactOptional(),
})

export type MempoolTxidFilterEntries = z.infer<typeof MempoolTxidFilterEntriesSchema>

export const WsErrorDataSchema = z.object({ error: z.object({ message: z.string() }) })

export type WsErrorData = z.infer<typeof WsErrorDataSchema>

export const WsResponseSchema = z.object({
  id: z.string(),
  data: z
    .xor([
      WsInfoResSchema,
      WsBlockHashResSchema,
      BlockSchema,
      AddressSchema,
      z.array(UtxoSchema),
      TxSchema,
      WsEstimateFeeResSchema,
      ResultStringResponseSchema,
      FiatTickerSchema,
      FiatTickersSchema,
      AvailableVsCurrenciesSchema,
      WsRpcCallResSchema,
      MempoolTxidFilterEntriesSchema,
      WsErrorDataSchema,
      z.object({}),
    ])
    .meta({ description: 'Method-specific result, or WsErrorData on failure.' }),
})

export type WsResponse = z.infer<typeof WsResponseSchema>

export const EthereumGasDataSchema = z
  .object({
    baseFeePerGas: AmountStringSchema.exactOptional(),
    blockGasUsed: AmountStringSchema.exactOptional(),
    blockGasLimit: AmountStringSchema.exactOptional(),
  })
  .meta({
    description:
      "EVM block-level gas figures pushed with subscribeNewBlock notifications, used by the frontend to deterministically project the next block's EIP-1559 base fee. Decimal strings, omitted for pre-London blocks.\n",
  })

export type EthereumGasData = z.infer<typeof EthereumGasDataSchema>

export const WsNewBlockSchema = z
  .object({
    height: z.number(),
    hash: z.string(),
    evmData: z
      .xor([EthereumGasDataSchema, z.null()])
      .meta({
        description: 'EVM gas data for the EIP-1559 base-fee projection; null on non-EVM chains.',
      }),
  })
  .meta({ description: 'Pushed to subscribeNewBlock subscribers when a new block is connected.' })

export type WsNewBlock = z.infer<typeof WsNewBlockSchema>

export const PageParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(1),
)
export const PageSizeParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(1).max(1000),
)
export const BlockPageSizeParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(1).max(1000),
)
export const FromHeightParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const ToHeightParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const DetailsParamsSchema = z
  .enum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'])
  .default('txids')
export const TokensParamsSchema = z.enum(['nonzero', 'used', 'derived']).default('nonzero')
export const FilterParamsSchema = z.union([
  z.enum(['inputs', 'outputs']),
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  ),
])
export const ContractFilterParamsSchema = z.string()
export const ProtocolsParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string().meta({ examples: ['erc4626'] })),
  ),
)
export const SecondaryCurrencyParamsSchema = z.string().meta({ examples: ['usd'] })
export const GapParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0).max(10000),
)
export const ConfirmedNonceParamsSchema = z.stringbool()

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

export const getApiStatusHandler = defineHandler({ response: SystemInfoSchema })

export const getApiIndexHandler = defineHandler({ response: SystemInfoSchema })

export const getApiV2BlockIndexHeightHandler = defineHandler({
  param: z.object({
    height: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  response: BlockHashResponseSchema,
})

export const getApiV2BlockBlockIdHandler = defineHandler({
  param: z.object({ blockId: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
  }),
  response: BlockSchema,
})

export const getApiV2RawblockBlockIdHandler = defineHandler({
  param: z.object({ blockId: z.string() }),
  response: BlockRawSchema,
})

export const getApiV2BlockFiltersIndexHandler = defineHandler({
  query: z.object({
    scriptType: z.string(),
    lastN: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: BlockFiltersSchema,
})

export const getApiV2TxTxidHandler = defineHandler({
  param: z.object({ txid: z.string() }),
  query: z.object({ spending: z.stringbool().exactOptional() }),
  response: TxSchema,
})

export const getApiV2TxSpecificTxidHandler = defineHandler({
  param: z.object({ txid: z.string() }),
  response: z.any().meta({ description: 'Arbitrary chain-specific transaction payload.' }),
})

export const getApiRawtxTxidHandler = defineHandler({
  param: z.object({ txid: z.string() }),
  response: z.string(),
})

export const getApiV2SendtxHexHandler = defineHandler({
  param: z.object({ hex: z.string().regex(/^[0-9a-fA-F]+$/) }),
  response: SendTransactionResponseSchema,
})

export const postApiV2SendtxIndexHandler = defineHandler({
  response: SendTransactionResponseSchema,
})

export const getApiV2AddressAddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    details: z
      .enum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'])
      .default('txids')
      .exactOptional(),
    filter: z
      .union([
        z.enum(['inputs', 'outputs']),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      ])
      .exactOptional(),
    contract: z.string().exactOptional(),
    protocols: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['erc4626'] })),
      )
      .exactOptional(),
    secondary: z
      .string()
      .meta({ examples: ['usd'] })
      .exactOptional(),
    confirmedNonce: z.stringbool().exactOptional(),
  }),
  response: AddressSchema,
})

export const getApiV2XpubXpubHandler = defineHandler({
  param: z.object({ xpub: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    details: z
      .enum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'])
      .default('txids')
      .exactOptional(),
    tokens: z.enum(['nonzero', 'used', 'derived']).default('nonzero').exactOptional(),
    filter: z
      .union([
        z.enum(['inputs', 'outputs']),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      ])
      .exactOptional(),
    contract: z.string().exactOptional(),
    protocols: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['erc4626'] })),
      )
      .exactOptional(),
    secondary: z
      .string()
      .meta({ examples: ['usd'] })
      .exactOptional(),
    gap: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .exactOptional(),
  }),
  response: AddressSchema,
})

export const getApiV2UtxoDescriptorHandler = defineHandler({
  param: z.object({ descriptor: z.string() }),
  query: z.object({
    confirmed: z.stringbool().exactOptional(),
    gap: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .exactOptional(),
  }),
  response: z.array(UtxoSchema),
})

export const getApiV2BalancehistoryDescriptorHandler = defineHandler({
  param: z.object({ descriptor: z.string() }),
  query: z.object({
    from: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fiatcurrency: z
      .string()
      .meta({ examples: ['usd'] })
      .exactOptional(),
    groupBy: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    gap: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .exactOptional(),
  }),
  response: z.array(BalanceHistorySchema),
})

export const getApiV2ContractContractHandler = defineHandler({
  param: z.object({ contract: z.string() }),
  query: z.object({
    currency: z
      .string()
      .meta({ examples: ['usd'] })
      .exactOptional(),
    protocols: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['erc4626'] })),
      )
      .exactOptional(),
  }),
  response: ContractInfoResultSchema,
})

export const getApiV2EstimatefeeBlocksHandler = defineHandler({
  param: z.object({
    blocks: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1),
    ),
  }),
  query: z.object({ conservative: z.stringbool().default(true).exactOptional() }),
  response: ResultStringResponseSchema,
})

export const getApiV2FeestatsBlockIdHandler = defineHandler({
  param: z.object({ blockId: z.string() }),
  response: FeeStatsSchema,
})

export const getApiV2TickersIndexHandler = defineHandler({
  query: z.object({
    currency: z
      .string()
      .meta({ examples: ['usd'] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    block: z.string().exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: FiatTickerSchema,
})

export const getApiV2MultiTickersIndexHandler = defineHandler({
  query: z.object({
    timestamp: z
      .string()
      .regex(/^[0-9]+(,[0-9]+)*$/)
      .meta({ examples: ['1710000000,1720000000'] }),
    currency: z
      .string()
      .meta({ examples: ['usd'] })
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: z.array(FiatTickerSchema),
})

export const getApiV2TickersListIndexHandler = defineHandler({
  query: z.object({
    timestamp: z.coerce.bigint().pipe(z.int64()),
    token: z.string().exactOptional(),
  }),
  response: AvailableVsCurrenciesSchema,
})

export const getApiV1BlockIndexHeightHandler = defineHandler({
  param: z.object({
    height: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  response: BlockHashResponseSchema,
})

export const getApiV1TxTxidHandler = defineHandler({
  param: z.object({ txid: z.string() }),
  response: LegacyObjectSchema,
})

export const getApiV1AddressAddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: LegacyObjectSchema,
})

export const getApiV1UtxoAddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: z.array(LegacyObjectSchema),
})

export const getApiV1BlockBlockIdHandler = defineHandler({
  param: z.object({ blockId: z.string() }),
  response: LegacyObjectSchema,
})

export const getApiV1EstimatefeeBlocksHandler = defineHandler({
  param: z.object({
    blocks: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1),
    ),
  }),
  response: ResultStringResponseSchema,
})

export const getApiV1SendtxHexHandler = defineHandler({
  param: z.object({ hex: z.string().regex(/^[0-9a-fA-F]+$/) }),
  response: SendTransactionResponseSchema,
})

export const postApiV1SendtxIndexHandler = defineHandler({
  response: SendTransactionResponseSchema,
})

export const getWebsocketHandler = defineHandler({})
