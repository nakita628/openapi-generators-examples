import { t } from 'elysia'

export const LegacyObjectSchema = t.Object(
  {},
  {
    description: 'Legacy Bitcore Insight-compatible payload. Use API V2 for stable typed schemas.',
  },
)

export const ErrorResponseSchema = t.Object({
  error: t.String({ description: 'Human-readable error message.' }),
})

export const AmountStringSchema = t.String({
  pattern: '^-?[0-9]+$',
  examples: ['100000000', '17177839694340'],
  description: 'Integer amount in the lowest chain denomination, encoded as a string.',
})

export const TokenStandardSchema = t.UnionEnum(
  [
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
  ],
  {
    description: 'Token standard name. Empty string means no token standard is known.',
    default: undefined,
  },
)

export const BlockHashResponseSchema = t.Object({ blockHash: t.String() })

export const ResultStringResponseSchema = t.Object({
  result: t.String({
    description: 'Result string, usually a decimal amount in chain base currency.',
  }),
})

export const SendTransactionResponseSchema = t.Object({
  result: t.String({ description: 'Broadcast transaction id/hash.' }),
})

export const AddressAliasSchema = t.Object({
  Type: t.Optional(t.String()),
  Alias: t.Optional(t.String()),
})

export const AddressAliasesSchema = t.Record(t.String(), AddressAliasSchema)

export const MultiTokenValueSchema = t.Object({
  id: t.Optional(AmountStringSchema),
  value: t.Optional(AmountStringSchema),
})

export const TokenTransferSchema = t.Object({
  type: TokenStandardSchema,
  standard: TokenStandardSchema,
  from: t.String(),
  to: t.String(),
  contract: t.String(),
  name: t.Optional(t.String()),
  symbol: t.Optional(t.String()),
  decimals: t.Integer({ maximum: 9007199254740991 }),
  value: t.Optional(AmountStringSchema),
  multiTokenValues: t.Optional(t.Array(MultiTokenValueSchema)),
})

export const VinSchema = t.Object({
  txid: t.Optional(t.String()),
  vout: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  sequence: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  n: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  addresses: t.Optional(t.Array(t.String())),
  isAddress: t.Boolean(),
  isOwn: t.Optional(t.Boolean()),
  value: t.Optional(AmountStringSchema),
  hex: t.Optional(t.String()),
  asm: t.Optional(t.String()),
  coinbase: t.Optional(t.String()),
})

export const VoutSchema = t.Object({
  value: t.Optional(AmountStringSchema),
  n: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  spent: t.Optional(t.Boolean()),
  spentTxId: t.Optional(t.String()),
  spentIndex: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  spentHeight: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  hex: t.Optional(t.String()),
  asm: t.Optional(t.String()),
  addresses: t.Union([t.Array(t.String()), t.Null()]),
  isAddress: t.Boolean(),
  isOwn: t.Optional(t.Boolean()),
  type: t.Optional(t.String()),
})

export const EthereumInternalTransferSchema = t.Object({
  type: t.Integer({ maximum: 9007199254740991 }),
  from: t.String(),
  to: t.String(),
  value: t.Optional(AmountStringSchema),
})

export const EthereumParsedInputParamSchema = t.Object({
  type: t.String(),
  values: t.Optional(t.Array(t.String())),
})

export const EthereumParsedInputDataSchema = t.Object({
  methodId: t.String({ description: 'First 4 bytes of the input data.' }),
  name: t.String({ description: 'Parsed function name when recognized.' }),
  function: t.Optional(t.String({ description: 'Full function signature when recognized.' })),
  params: t.Optional(t.Array(EthereumParsedInputParamSchema)),
  parsedDataTruncated: t.Optional(
    t.Boolean({
      description:
        'True when input data exceeded the parse-size budget and parameters were not decoded.',
    }),
  ),
})

export const EthereumSpecificSchema = t.Object({
  type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  createdContract: t.Optional(t.String()),
  status: t.Integer({ maximum: 9007199254740991, description: '1 success, 0 failed, -1 pending.' }),
  error: t.Optional(t.String()),
  nonce: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  gasLimit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  gasUsed: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  gasPrice: t.Optional(AmountStringSchema),
  effectiveGasPrice: t.Optional(AmountStringSchema),
  maxPriorityFeePerGas: t.Optional(AmountStringSchema),
  maxFeePerGas: t.Optional(AmountStringSchema),
  baseFeePerGas: t.Optional(AmountStringSchema),
  l1Fee: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  l1FeeScalar: t.Optional(t.String()),
  l1GasPrice: t.Optional(AmountStringSchema),
  l1GasUsed: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  data: t.Optional(t.String()),
  parsedData: t.Optional(EthereumParsedInputDataSchema),
  internalTransfers: t.Optional(t.Array(EthereumInternalTransferSchema)),
})

export const TxChainExtraDataSchema = t.Object({
  payloadType: t.String({
    description: 'Discriminator for normalized chain-specific payloads, for example tron.',
  }),
  payload: t.Optional(t.Unknown()),
})

export const AccountChainExtraDataSchema = t.Object({
  payloadType: t.String(),
  payload: t.Optional(t.Unknown()),
})

export const TxSchema = t.Object({
  txid: t.String(),
  version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lockTime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  vin: t.Array(VinSchema),
  vout: t.Array(VoutSchema),
  blockHash: t.Optional(t.String()),
  blockHeight: t.Integer({
    maximum: 9007199254740991,
    description: '-1 for unconfirmed transactions.',
  }),
  confirmations: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  confirmationETABlocks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  confirmationETASeconds: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  blockTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  vsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  value: t.Optional(AmountStringSchema),
  valueIn: t.Optional(AmountStringSchema),
  fees: t.Optional(AmountStringSchema),
  hex: t.Optional(t.String()),
  rbf: t.Optional(t.Boolean()),
  coinSpecificData: t.Optional(t.Unknown()),
  chainExtraData: t.Optional(TxChainExtraDataSchema),
  tokenTransfers: t.Optional(t.Array(TokenTransferSchema)),
  ethereumSpecific: t.Optional(EthereumSpecificSchema),
  addressAliases: t.Optional(AddressAliasesSchema),
})

export const FeeStatsSchema = t.Object({
  txCount: t.Integer({ maximum: 9007199254740991 }),
  totalFeesSat: t.Optional(AmountStringSchema),
  averageFeePerKb: t.Number(),
  decilesFeePerKb: t.Array(t.Number()),
})

export const Erc4626TokenMetadataSchema = t.Object({
  contract: t.String(),
  name: t.Optional(t.String()),
  symbol: t.Optional(t.String()),
  decimals: t.Integer({ maximum: 9007199254740991 }),
})

export const Erc4626TokenSchema = t.Object({
  asset: t.Optional(Erc4626TokenMetadataSchema),
  share: t.Optional(Erc4626TokenMetadataSchema),
  totalAssets: t.Optional(AmountStringSchema),
  convertToAssets1Share: t.Optional(AmountStringSchema),
  convertToShares1Asset: t.Optional(AmountStringSchema),
  previewDeposit1Asset: t.Optional(AmountStringSchema),
  previewRedeem1Share: t.Optional(AmountStringSchema),
  error: t.Optional(t.String()),
})

export const ContractInfoProtocolsSchema = t.Object({ erc4626: t.Optional(Erc4626TokenSchema) })

export const ContractInfoRatesSchema = t.Object({
  baseRate: t.Optional(t.Number()),
  currency: t.Optional(t.String()),
  secondaryRate: t.Optional(t.Number()),
})

export const ContractInfoResultSchema = t.Object({
  type: TokenStandardSchema,
  standard: TokenStandardSchema,
  contract: t.String(),
  name: t.String(),
  symbol: t.String(),
  decimals: t.Integer({ maximum: 9007199254740991 }),
  createdInBlock: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  destructedInBlock: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rates: t.Optional(ContractInfoRatesSchema),
  protocols: t.Optional(ContractInfoProtocolsSchema),
  blockHeight: t.Integer({ maximum: 9007199254740991 }),
})

export const TokenSchema = t.Object({
  type: TokenStandardSchema,
  standard: TokenStandardSchema,
  name: t.String(),
  path: t.Optional(t.String()),
  contract: t.Optional(t.String()),
  transfers: t.Integer({ maximum: 9007199254740991 }),
  symbol: t.Optional(t.String()),
  decimals: t.Integer({ maximum: 9007199254740991 }),
  balance: t.Optional(AmountStringSchema),
  baseValue: t.Optional(t.Number()),
  secondaryValue: t.Optional(t.Number()),
  ids: t.Optional(t.Array(AmountStringSchema)),
  multiTokenValues: t.Optional(t.Array(MultiTokenValueSchema)),
  totalReceived: t.Optional(AmountStringSchema),
  totalSent: t.Optional(AmountStringSchema),
  protocols: t.Optional(
    t.Array(t.String(), { description: 'Indexed protocol identifiers such as erc4626.' }),
  ),
})

export const StakingPoolSchema = t.Object({
  contract: t.String(),
  name: t.String(),
  pendingBalance: t.Optional(AmountStringSchema),
  pendingDepositedBalance: t.Optional(AmountStringSchema),
  depositedBalance: t.Optional(AmountStringSchema),
  withdrawTotalAmount: t.Optional(AmountStringSchema),
  claimableAmount: t.Optional(AmountStringSchema),
  restakedReward: t.Optional(AmountStringSchema),
  autocompoundBalance: t.Optional(AmountStringSchema),
})

export const AddressSchema = t.Object({
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  itemsOnPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  address: t.String(),
  balance: t.Optional(AmountStringSchema),
  totalReceived: t.Optional(AmountStringSchema),
  totalSent: t.Optional(AmountStringSchema),
  unconfirmedBalance: t.Optional(AmountStringSchema),
  unconfirmedTxs: t.Integer({ maximum: 9007199254740991 }),
  unconfirmedSending: t.Optional(AmountStringSchema),
  unconfirmedReceiving: t.Optional(AmountStringSchema),
  immatureBalance: t.Optional(AmountStringSchema),
  txs: t.Integer({ maximum: 9007199254740991 }),
  addrTxCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  nonTokenTxs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  internalTxs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  transactions: t.Optional(t.Array(TxSchema)),
  txids: t.Optional(t.Array(t.String())),
  nonce: t.Optional(t.String()),
  confirmedNonce: t.Optional(t.String()),
  usedTokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  tokens: t.Optional(t.Array(TokenSchema)),
  secondaryValue: t.Optional(t.Number()),
  tokensBaseValue: t.Optional(t.Number()),
  tokensSecondaryValue: t.Optional(t.Number()),
  totalBaseValue: t.Optional(t.Number()),
  totalSecondaryValue: t.Optional(t.Number()),
  contractInfo: t.Optional(ContractInfoResultSchema),
  erc20Contract: t.Optional(ContractInfoResultSchema),
  addressAliases: t.Optional(AddressAliasesSchema),
  stakingPools: t.Optional(t.Array(StakingPoolSchema)),
  chainExtraData: t.Optional(AccountChainExtraDataSchema),
})

export const UtxoSchema = t.Object({
  txid: t.String(),
  vout: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  value: t.Optional(AmountStringSchema),
  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  confirmations: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  address: t.Optional(t.String()),
  path: t.Optional(t.String()),
  lockTime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  coinbase: t.Optional(t.Boolean()),
})

export const BalanceHistorySchema = t.Object({
  time: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  txs: t.Integer({ maximum: 9007199254740991 }),
  received: t.Optional(AmountStringSchema),
  sent: t.Optional(AmountStringSchema),
  sentToSelf: t.Optional(AmountStringSchema),
  rates: t.Optional(t.Record(t.String(), t.Number())),
  txid: t.Optional(t.String()),
})

export const BlockSchema = t.Object({
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  itemsOnPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  hash: t.String(),
  previousBlockHash: t.Optional(t.String()),
  nextBlockHash: t.Optional(t.String()),
  height: t.Integer({ maximum: 9007199254740991 }),
  confirmations: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  version: t.Optional(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })])),
  merkleRoot: t.Optional(t.String()),
  nonce: t.Optional(t.String()),
  bits: t.Optional(t.String()),
  difficulty: t.Optional(t.String()),
  tx: t.Optional(
    t.Array(t.String(), {
      description: 'Transaction ids when full transactions are not returned.',
    }),
  ),
  txCount: t.Integer({ maximum: 9007199254740991 }),
  txs: t.Optional(t.Array(TxSchema, { description: 'Full transaction details for this page.' })),
  addressAliases: t.Optional(AddressAliasesSchema),
})

export const BlockRawSchema = t.Object({ hex: t.String() })

export const BlockFiltersSchema = t.Object({
  P: t.Integer({ maximum: 9007199254740991 }),
  M: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  zeroedKey: t.Boolean(),
  blockFilters: t.Record(t.String(), t.Object({ blockHash: t.String(), filter: t.String() })),
})

export const BackendInfoSchema = t.Object({
  error: t.Optional(t.String()),
  chain: t.Optional(t.String()),
  blocks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  headers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  bestBlockHash: t.Optional(t.String()),
  difficulty: t.Optional(t.String()),
  sizeOnDisk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  version: t.Optional(t.String()),
  subversion: t.Optional(t.String()),
  protocolVersion: t.Optional(t.String()),
  timeOffset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  warnings: t.Optional(t.String()),
  consensus_version: t.Optional(t.String()),
  consensus: t.Optional(t.Unknown()),
})

export const InternalStateColumnSchema = t.Object({
  name: t.Optional(t.String()),
  version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rows: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  keyBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  valueBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  updated: t.Optional(t.String()),
})

export const BlockbookInfoSchema = t.Object({
  coin: t.String(),
  network: t.String(),
  host: t.String(),
  version: t.String(),
  gitCommit: t.String(),
  buildTime: t.String(),
  syncMode: t.Boolean(),
  initialSync: t.Boolean(),
  inSync: t.Boolean(),
  bestHeight: t.Integer({ maximum: 9007199254740991 }),
  lastBlockTime: t.Optional(t.String()),
  inSyncMempool: t.Optional(t.Boolean()),
  lastMempoolTime: t.Optional(t.String()),
  mempoolSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  decimals: t.Integer({ maximum: 9007199254740991 }),
  dbSize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  hasFiatRates: t.Optional(t.Boolean()),
  hasTokenFiatRates: t.Optional(t.Boolean()),
  currentFiatRatesTime: t.Optional(t.String()),
  historicalFiatRatesTime: t.Optional(t.String()),
  historicalTokenFiatRatesTime: t.Optional(t.String()),
  supportedStakingPools: t.Optional(t.Array(t.String())),
  dbSizeFromColumns: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  dbColumns: t.Optional(t.Array(InternalStateColumnSchema)),
  about: t.String(),
})

export const SystemInfoSchema = t.Object({
  blockbook: t.Optional(BlockbookInfoSchema),
  backend: t.Optional(BackendInfoSchema),
})

export const FiatTickerSchema = t.Object({
  ts: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  rates: t.Record(t.String(), t.Number()),
  error: t.Optional(t.String()),
})

export const AvailableVsCurrenciesSchema = t.Object({
  ts: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  available_currencies: t.Array(t.String()),
  error: t.Optional(t.String()),
})

export const WsPrivatePendingSchema = t.Object(
  {
    nonces: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    txids: t.Optional(t.Array(t.String())),
  },
  {
    description:
      'Ethereum-like only: the private (alternative send-tx / relay) transactions the wallet knows are in flight for the queried address. Only nonces drive behavior; txids are reserved for future use. See docs/evm-send.md.',
  },
)

export const WsAccountInfoReqSchema = t.Object({
  descriptor: t.String(),
  details: t.Optional(
    t.UnionEnum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'], {
      default: undefined,
    }),
  ),
  tokens: t.Optional(t.UnionEnum(['derived', 'used', 'nonzero'], { default: undefined })),
  protocols: t.Optional(t.Array(t.String())),
  pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  from: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  to: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  contractFilter: t.Optional(t.String()),
  secondaryCurrency: t.Optional(t.String()),
  gap: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  confirmedNonce: t.Optional(t.Boolean()),
  privatePending: t.Optional(WsPrivatePendingSchema),
})

export const WsContractInfoReqSchema = t.Object({
  contract: t.String(),
  currency: t.Optional(t.String()),
  protocols: t.Optional(t.Array(t.String())),
})

export const WsBlockHashReqSchema = t.Object({
  height: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
})

export const WsBlockReqSchema = t.Object({
  id: t.String(),
  pageSize: t.Optional(t.Integer({ maximum: 10000 })),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const WsAccountUtxoReqSchema = t.Object({ descriptor: t.String() })

export const WsBalanceHistoryReqSchema = t.Object({
  descriptor: t.String(),
  from: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  to: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  currencies: t.Optional(t.Array(t.String())),
  gap: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  groupBy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const WsTransactionReqSchema = t.Object({ txid: t.String() })

export const WsTransactionSpecificReqSchema = t.Object({ txid: t.String() })

export const WsEstimateFeeReqSchema = t.Object({
  blocks: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  specific: t.Optional(
    t.Object({
      conservative: t.Optional(t.Boolean()),
      txsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      from: t.Optional(t.String()),
      to: t.Optional(t.String()),
      data: t.Optional(t.String()),
      value: t.Optional(t.String()),
      privatePending: t.Optional(WsPrivatePendingSchema),
    }),
  ),
})

export const WsSendTransactionReqSchema = t.Object({
  hex: t.Optional(t.String()),
  disableAlternativeRpc: t.Optional(t.Boolean({ default: false })),
})

export const WsMempoolFiltersReqSchema = t.Object({
  scriptType: t.String(),
  fromTimestamp: t.Integer({ maximum: 9007199254740991 }),
  M: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const WsBlockFilterReqSchema = t.Object({
  scriptType: t.String(),
  blockHash: t.String(),
  M: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const WsBlockFiltersBatchReqSchema = t.Object({
  scriptType: t.String(),
  bestKnownBlockHash: t.String(),
  pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  M: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const WsRpcCallReqSchema = t.Object({
  from: t.Optional(t.String()),
  to: t.String(),
  data: t.String(),
})

export const WsSubscribeAddressesReqSchema = t.Object({
  addresses: t.Array(t.String()),
  newBlockTxs: t.Optional(t.Boolean()),
})

export const WsSubscribeFiatRatesReqSchema = t.Object({
  currency: t.Optional(t.String()),
  tokens: t.Optional(t.Array(t.String())),
})

export const WsCurrentFiatRatesReqSchema = t.Object({
  currencies: t.Optional(t.Array(t.String())),
  token: t.Optional(t.String()),
})

export const WsFiatRatesForTimestampsReqSchema = t.Object({
  timestamps: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  currencies: t.Optional(t.Array(t.String())),
  token: t.Optional(t.String()),
})

export const WsFiatRatesTickersListReqSchema = t.Object({
  timestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  token: t.Optional(t.String()),
})

export const WsRequestSchema = t.Object({
  id: t.String({ description: 'Client-chosen request id echoed by the response.' }),
  method: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
  params: t.Optional(
    t.Union(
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
        t.Object(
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
})

export const WsBackendInfoSchema = t.Object({
  version: t.Optional(t.String()),
  subversion: t.Optional(t.String()),
  consensus_version: t.Optional(t.String()),
  consensus: t.Optional(t.Unknown()),
})

export const WsInfoResSchema = t.Object({
  name: t.String(),
  shortcut: t.String(),
  network: t.String(),
  decimals: t.Integer({ maximum: 9007199254740991 }),
  version: t.String(),
  bestHeight: t.Integer({ maximum: 9007199254740991 }),
  bestHash: t.String(),
  block0Hash: t.String(),
  testnet: t.Boolean(),
  backend: WsBackendInfoSchema,
})

export const WsBlockHashResSchema = t.Object({ hash: t.String() })

export const Eip1559FeeSchema = t.Object({
  maxFeePerGas: t.Optional(AmountStringSchema),
  maxPriorityFeePerGas: t.Optional(AmountStringSchema),
  minWaitTimeEstimate: t.Optional(t.Number()),
  maxWaitTimeEstimate: t.Optional(t.Number()),
})

export const Eip1559FeesSchema = t.Object({
  baseFeePerGas: t.Optional(AmountStringSchema),
  low: t.Optional(Eip1559FeeSchema),
  medium: t.Optional(Eip1559FeeSchema),
  high: t.Optional(Eip1559FeeSchema),
  instant: t.Optional(Eip1559FeeSchema),
  networkCongestion: t.Optional(t.Number()),
  latestPriorityFeeRange: t.Optional(t.Array(AmountStringSchema)),
  historicalPriorityFeeRange: t.Optional(t.Array(AmountStringSchema)),
  historicalBaseFeeRange: t.Optional(t.Array(AmountStringSchema)),
  priorityFeeTrend: t.Optional(t.UnionEnum(['up', 'down'], { default: undefined })),
  baseFeeTrend: t.Optional(t.UnionEnum(['up', 'down'], { default: undefined })),
})

export const WsEstimateFeeResSchema = t.Object({
  feePerTx: t.Optional(AmountStringSchema),
  feePerUnit: t.Optional(AmountStringSchema),
  feeLimit: t.Optional(AmountStringSchema),
  eip1559: t.Optional(Eip1559FeesSchema),
})

export const FiatTickersSchema = t.Object({ tickers: t.Array(FiatTickerSchema) })

export const WsRpcCallResSchema = t.Object({ data: t.String() })

export const MempoolTxidFilterEntriesSchema = t.Object({
  entries: t.Optional(t.Record(t.String(), t.String())),
  usedZeroedKey: t.Optional(t.Boolean()),
})

export const WsErrorDataSchema = t.Object({ error: t.Object({ message: t.String() }) })

export const WsResponseSchema = t.Object({
  id: t.String(),
  data: t.Union(
    [
      WsInfoResSchema,
      WsBlockHashResSchema,
      BlockSchema,
      AddressSchema,
      t.Array(UtxoSchema),
      TxSchema,
      WsEstimateFeeResSchema,
      ResultStringResponseSchema,
      FiatTickerSchema,
      FiatTickersSchema,
      AvailableVsCurrenciesSchema,
      WsRpcCallResSchema,
      MempoolTxidFilterEntriesSchema,
      WsErrorDataSchema,
      t.Object({}),
    ],
    { description: 'Method-specific result, or WsErrorData on failure.' },
  ),
})

export const EthereumGasDataSchema = t.Object(
  {
    baseFeePerGas: t.Optional(AmountStringSchema),
    blockGasUsed: t.Optional(AmountStringSchema),
    blockGasLimit: t.Optional(AmountStringSchema),
  },
  {
    description:
      "EVM block-level gas figures pushed with subscribeNewBlock notifications, used by the frontend to deterministically project the next block's EIP-1559 base fee. Decimal strings, omitted for pre-London blocks.\n",
  },
)

export const WsNewBlockSchema = t.Object(
  {
    height: t.Number(),
    hash: t.String(),
    evmData: t.Union([EthereumGasDataSchema, t.Null()], {
      description: 'EVM gas data for the EIP-1559 base-fee projection; null on non-EVM chains.',
    }),
  },
  { description: 'Pushed to subscribeNewBlock subscribers when a new block is connected.' },
)
