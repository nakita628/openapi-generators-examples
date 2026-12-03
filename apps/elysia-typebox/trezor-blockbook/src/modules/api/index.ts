import { Elysia } from 'elysia'
import {
  AccountChainExtraDataSchema,
  AddressSchema,
  AddressAliasSchema,
  AddressAliasesSchema,
  AmountStringSchema,
  AvailableVsCurrenciesSchema,
  BackendInfoSchema,
  BalanceHistorySchema,
  BlockSchema,
  BlockFiltersSchema,
  BlockHashResponseSchema,
  BlockRawSchema,
  BlockbookInfoSchema,
  ContractInfoProtocolsSchema,
  ContractInfoRatesSchema,
  ContractInfoResultSchema,
  Erc4626TokenSchema,
  Erc4626TokenMetadataSchema,
  ErrorResponseSchema,
  EthereumInternalTransferSchema,
  EthereumParsedInputDataSchema,
  EthereumParsedInputParamSchema,
  EthereumSpecificSchema,
  FeeStatsSchema,
  FiatTickerSchema,
  InternalStateColumnSchema,
  LegacyObjectSchema,
  MultiTokenValueSchema,
  ResultStringResponseSchema,
  SendTransactionResponseSchema,
  StakingPoolSchema,
  SystemInfoSchema,
  TokenSchema,
  TokenStandardSchema,
  TokenTransferSchema,
  TxSchema,
  TxChainExtraDataSchema,
  UtxoSchema,
  VinSchema,
  VoutSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AccountChainExtraData: AccountChainExtraDataSchema,
    Address: AddressSchema,
    AddressAlias: AddressAliasSchema,
    AddressAliases: AddressAliasesSchema,
    AmountString: AmountStringSchema,
    AvailableVsCurrencies: AvailableVsCurrenciesSchema,
    BackendInfo: BackendInfoSchema,
    BalanceHistory: BalanceHistorySchema,
    Block: BlockSchema,
    BlockFilters: BlockFiltersSchema,
    BlockHashResponse: BlockHashResponseSchema,
    BlockRaw: BlockRawSchema,
    BlockbookInfo: BlockbookInfoSchema,
    ContractInfoProtocols: ContractInfoProtocolsSchema,
    ContractInfoRates: ContractInfoRatesSchema,
    ContractInfoResult: ContractInfoResultSchema,
    Erc4626Token: Erc4626TokenSchema,
    Erc4626TokenMetadata: Erc4626TokenMetadataSchema,
    ErrorResponse: ErrorResponseSchema,
    EthereumInternalTransfer: EthereumInternalTransferSchema,
    EthereumParsedInputData: EthereumParsedInputDataSchema,
    EthereumParsedInputParam: EthereumParsedInputParamSchema,
    EthereumSpecific: EthereumSpecificSchema,
    FeeStats: FeeStatsSchema,
    FiatTicker: FiatTickerSchema,
    InternalStateColumn: InternalStateColumnSchema,
    LegacyObject: LegacyObjectSchema,
    MultiTokenValue: MultiTokenValueSchema,
    ResultStringResponse: ResultStringResponseSchema,
    SendTransactionResponse: SendTransactionResponseSchema,
    StakingPool: StakingPoolSchema,
    SystemInfo: SystemInfoSchema,
    Token: TokenSchema,
    TokenStandard: TokenStandardSchema,
    TokenTransfer: TokenTransferSchema,
    Tx: TxSchema,
    TxChainExtraData: TxChainExtraDataSchema,
    Utxo: UtxoSchema,
    Vin: VinSchema,
    Vout: VoutSchema,
  })
  .get('/api/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemInfo', default: 'ErrorResponse' },
    detail: {
      tags: ['Status'],
      summary: 'Get Blockbook and backend status.',
      description:
        'Returns Blockbook sync state and connected backend metadata.\n\nLoad estimate: Low; constant-size status metadata.',
      operationId: 'getStatus',
    },
  })
  .get('/api', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemInfo', default: 'ErrorResponse' },
    detail: {
      tags: ['Status'],
      summary: 'Get status from the API index handler.',
      description:
        'Alias served by the same handler as /api/status on full public\ninterfaces.\n\nLoad estimate: Low; constant-size status metadata.',
      operationId: 'getApiIndexStatus',
    },
  })
  .get('/api/v2/block-index/:height', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBlockHashByHeightParams,
    response: { 200: 'BlockHashResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Blocks'],
      summary: 'Get a block hash by height.',
      description:
        'Returns the block hash for a height on the backend main chain.\nBlockbook follows the backend main chain; after a rollback or reorg,\nheight lookups resolve to the current main-chain block.\n\nLoad estimate: Low; indexed height-to-hash lookup.',
      operationId: 'getBlockHashByHeight',
    },
  })
  .get('/api/v2/block/:blockId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBlockParams,
    query: ApiModel.getBlockQuery,
    response: { 200: 'Block', default: 'ErrorResponse' },
    detail: {
      tags: ['Blocks'],
      summary: 'Get a block by height or hash.',
      description:
        'Returns block information with paged transactions. When full\ntransaction details are unavailable, the response can contain only\ntransaction ids.\n\nBlockbook follows the backend main chain. Height lookups always return\nthe current main-chain block. Hash lookups can return a block from\nanother fork only if the backend still keeps it.\n\nLoad estimate: Medium; grows mainly with block transaction count and\nrequested page.',
      operationId: 'getBlock',
    },
  })
  .get('/api/v2/rawblock/:blockId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getRawBlockParams,
    response: { 200: 'BlockRaw', default: 'ErrorResponse' },
    detail: {
      tags: ['Blocks'],
      summary: 'Get raw block hex.',
      description:
        'Returns raw serialized block data.\n\nLoad estimate: High for large blocks; payload size grows with the raw\nblock size.',
      operationId: 'getRawBlock',
    },
  })
  .get('/api/v2/block-filters', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getBlockFiltersQuery,
    response: { 200: 'BlockFilters', default: 'ErrorResponse' },
    detail: {
      tags: ['Blocks'],
      summary: 'Get compact block filters.',
      description:
        'Returns compact block filters for the script type configured on this\nBlockbook instance. Provide either lastN or a from/to range. When to is\nomitted for a range, the current best height is used.\n\nLoad estimate: High for wide ranges; work and payload grow linearly\nwith the number of requested filters.',
      operationId: 'getBlockFilters',
    },
  })
  .get('/api/v2/tx/:txid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTransactionParams,
    query: ApiModel.getTransactionQuery,
    response: { 200: 'Tx', default: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'Get a normalized transaction.',
      description:
        'Returns normalized transaction data with the same general structure for\nall supported coins. Coin-specific fields that do not fit the common\nshape are omitted here; use getTransactionSpecific for backend-native\nJSON.\n\nBitcoin-like confirmed transactions include blockHash, confirmations,\nblockTime, size/vsize, value/valueIn, fees, and hex. Unconfirmed\ntransactions can include confirmationETABlocks and\nconfirmationETASeconds.\n\nEthereum-like transactions have one vin and one vout, tokenTransfers,\nethereumSpecific execution data, and optional addressAliases. Parsed\ninput data is included when the 4byte signature can be resolved.\n\nFor mined transactions, blockTime is the block timestamp. For mempool\ntransactions, blockTime is when this Blockbook instance first learned\nabout the transaction and can differ between instances.\n\nLoad estimate: Medium; grows with inputs, outputs, token transfers,\naddress aliases, and spending=true extra lookups.',
      operationId: 'getTransaction',
    },
  })
  .get('/api/v2/tx-specific/:txid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTransactionSpecificParams,
    response: { 200: ApiModel.getTransactionSpecificResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'Get blockchain-specific transaction JSON.',
      description:
        'Returns transaction data in the exact backend-specific format. Use this\nwhen a chain exposes fields that are intentionally absent from the\nnormalized Tx schema.\n\nLoad estimate: Medium; payload size depends on chain-specific fields\nand transaction complexity.',
      operationId: 'getTransactionSpecific',
    },
  })
  .get('/api/rawtx/:txid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getRawTransactionParams,
    response: { 200: ApiModel.getRawTransactionResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'Get raw transaction hex.',
      description:
        'Unversioned public endpoint exposed by Blockbook for raw transaction\ndata.\n\nLoad estimate: Medium; payload size grows with raw transaction size.',
      operationId: 'getRawTransaction',
    },
  })
  .get('/api/v2/sendtx/:hex', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.sendTransactionByGetParams,
    response: { 200: 'SendTransactionResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'Broadcast a raw transaction using the path.',
      description:
        'Broadcasts hex-encoded raw transaction data. Prefer POST for large\npayloads.\n\nLoad estimate: High; validates and forwards to the backend, with cost\ngrowing with transaction size and backend mempool policy checks.',
      operationId: 'sendTransactionByGet',
    },
  })
  .post('/api/v2/sendtx', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SendTransactionResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'Broadcast a raw transaction using the request body.',
      description:
        'Broadcasts hex-encoded raw transaction data from the request body. The\ntrailing slash is mandatory in the Blockbook handler. POST bodies are\nlimited to 8 MiB.\n\nLoad estimate: High; validates and forwards to the backend, with cost\ngrowing with transaction size and backend mempool policy checks.',
      operationId: 'sendTransactionByPost',
    },
  })
  .get('/api/v2/address/:address', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAddressParams,
    query: ApiModel.getAddressQuery,
    response: { 200: 'Address', default: 'ErrorResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'Get address/account details.',
      description:
        'Returns balances and transactions of an address. Transactions are\nsorted by block height with newest blocks first. Response size is\ncontrolled by the details parameter.\n\nAt details=basic, mempool transactions are not aggregated:\nunconfirmedBalance, unconfirmedSending, and unconfirmedReceiving are\nomitted, and unconfirmedTxs reports the raw mempool index size for the\naddress.\n\nFor Bitcoin-type coins, immatureBalance is the part of balance held in\ncoinbase outputs that cannot be spent yet; it is omitted when zero.\n\nLoad estimate: Variable; basic is low, token/tokenBalances and\ntxids/txslight are medium, and txs can be high as it grows with\npageSize, transactions, token rows, filters, and protocol enrichment.',
      operationId: 'getAddress',
    },
  })
  .get('/api/v2/xpub/:xpub', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getXpubParams,
    query: ApiModel.getXpubQuery,
    response: { 200: 'Address', default: 'ErrorResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'Get XPUB or descriptor account details.',
      description:
        "Returns balances and transactions of an XPUB or output descriptor for\nBitcoin-type coins. Transactions are sorted by block height with newest\nblocks first. URL-encode descriptors before placing them after /xpub/.\n\nBlockbook expects XPUBs at level 3 of the derivation path, for example\nm/purpose'/coin_type'/account'. It derives the remaining\nchange/address_index path. The BIP scheme is inferred from the XPUB\nprefix; unknown prefixes default to BIP44.\n\nSupported descriptors are pkh(xpub), sh(wpkh(xpub)), wpkh(xpub), and\ntr(xpub). Descriptors can include origin paths and change selectors\nsuch as <0;1> or {0,1}; when change is omitted, Blockbook defaults to\n<0;1>.\n\nimmatureBalance reports the part of balance held in coinbase outputs\nthat cannot be spent yet; it is omitted when zero.\n\nNote: usedTokens always reports the total number of used addresses for\nthe XPUB, regardless of the tokens query filter.\n\nLoad estimate: High for broad accounts; grows with derived addresses,\ngap, used address count, pageSize, transaction history, token rows, and\nprotocol enrichment.",
      operationId: 'getXpub',
    },
  })
  .get('/api/v2/utxo/:descriptor', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUtxoParams,
    query: ApiModel.getUtxoQuery,
    response: { 200: ApiModel.getUtxoResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'Get UTXOs for an address, XPUB, or descriptor.',
      description:
        'Returns unspent outputs for an address, XPUB, or descriptor on\nBitcoin-type coins. By default both confirmed and unconfirmed UTXOs are\nreturned; confirmed=true filters out unconfirmed entries. Results are\nsorted by block height with newest entries first.\n\nUnconfirmed UTXOs omit height, have confirmations set to 0, and can\ninclude lockTime. XPUB and descriptor UTXOs also include address and\nderivation path when available. Coinbase UTXOs include coinbase=true\nonly up to the coinbase confirmation limit, currently 100 blocks.\n\nLoad estimate: Variable; address lookups are usually medium, while\nXPUB/descriptor lookups grow with gap, derived addresses, and UTXO\ncount.',
      operationId: 'getUtxo',
    },
  })
  .get('/api/v2/balancehistory/:descriptor', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBalanceHistoryParams,
    query: ApiModel.getBalanceHistoryQuery,
    response: { 200: ApiModel.getBalanceHistoryResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'Get account balance history.',
      description:
        'Returns balance history points for an address, XPUB, or descriptor.\nfrom and to are Unix timestamps. groupBy is an aggregation interval in\nseconds and defaults to 3600. When fiatcurrency is omitted, rates can\ncontain all available currencies. sentToSelf is the amount sent from an\naddress to itself or within addresses of the same XPUB.\n\nLoad estimate: High; grows with account transaction history, time span,\ngrouping cardinality, fiat rate lookups, and XPUB/descriptor gap.',
      operationId: 'getBalanceHistory',
    },
  })
  .get('/api/v2/contract/:contract', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getContractInfoParams,
    query: ApiModel.getContractInfoQuery,
    response: { 200: 'ContractInfoResult', default: 'ErrorResponse' },
    detail: {
      tags: ['Contracts'],
      summary: 'Get contract metadata.',
      description:
        "Returns indexed token/contract metadata and optional current protocol\nenrichments such as ERC4626.\n\nblockHeight reflects the indexer's best block at request time.\nERC4626 fields under protocols.erc4626 are fetched through JSON-RPC\ncalls pinned to that exact blockHeight, so the ERC4626 values are a\nconsistent snapshot. If a vault is detected but the underlying asset\nmetadata cannot be resolved, protocols.erc4626 contains error and omits\nasset; callers must not derive fiat rates or human-unit exchange rates\nfrom such a partial response.\n\nLoad estimate: Medium; indexed metadata is cheap, but optional protocol\nenrichment can add backend RPC calls and token metadata lookups.",
      operationId: 'getContractInfo',
    },
  })
  .get('/api/v2/estimatefee/:blocks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.estimateFeeParams,
    query: ApiModel.estimateFeeQuery,
    response: { 200: 'ResultStringResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Fees'],
      summary: 'Estimate a fee target.',
      description:
        'Returns backend fee estimation for the requested confirmation target.\n\nLoad estimate: Low; a small backend fee estimate lookup.',
      operationId: 'estimateFee',
    },
  })
  .get('/api/v2/feestats/:blockId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFeeStatsParams,
    response: { 200: 'FeeStats', default: 'ErrorResponse' },
    detail: {
      tags: ['Fees'],
      summary: 'Get fee statistics for a block.',
      description:
        'Returns fee statistics for transactions in one block.\n\nLoad estimate: Medium to high; grows with the number of transactions\nin the requested block.',
      operationId: 'getFeeStats',
    },
  })
  .get('/api/v2/tickers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFiatTickerQuery,
    response: { 200: 'FiatTicker', default: 'ErrorResponse' },
    detail: {
      tags: ['Fiat'],
      summary: 'Get current or historical fiat rates.',
      description:
        'Returns currency rates for the requested currency and date. If a rate\nis unavailable for the exact timestamp, the closest available rate can\nbe returned. Responses include the actual rate timestamp. Without a\ncurrency parameter, all available currencies can be returned. A rate of\n-1 marks an unavailable or invalid currency for that timestamp.\n\nLoad estimate: Low to medium; specific currency lookups are cheap,\nwhile omitted currency and token lookups increase response size.',
      operationId: 'getFiatTicker',
    },
  })
  .get('/api/v2/multi-tickers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFiatTickersForTimestampsQuery,
    response: { 200: ApiModel.getFiatTickersForTimestampsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Fiat'],
      summary: 'Get fiat rates for multiple timestamps.',
      description:
        'Returns fiat rate tickers for a comma-separated list of Unix\ntimestamps.\n\nLoad estimate: Medium; work and payload grow linearly with timestamp\ncount, plus token/currency selection.',
      operationId: 'getFiatTickersForTimestamps',
    },
  })
  .get('/api/v2/tickers-list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFiatTickersListQuery,
    response: { 200: 'AvailableVsCurrencies', default: 'ErrorResponse' },
    detail: {
      tags: ['Fiat'],
      summary: 'Get currencies available for a timestamp.',
      description:
        'Returns available secondary currencies for a date together with the\nactual rate timestamp.\n\nLoad estimate: Low to medium; token lookups and wide currency lists\nincrease response size.',
      operationId: 'getFiatTickersList',
    },
  })
  .get('/api/v1/block-index/:height', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLegacyBlockHashByHeightParams,
    response: { 200: 'BlockHashResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Legacy'],
      summary: 'Legacy get block hash by height.',
      description:
        'Bitcore Insight-compatible V1 route for Bitcoin-type coins.\n\nLoad estimate: Low; indexed height-to-hash lookup.',
      operationId: 'getLegacyBlockHashByHeight',
    },
  })
  .get('/api/v1/tx/:txid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLegacyTransactionParams,
    response: { 200: 'LegacyObject', default: 'ErrorResponse' },
    detail: {
      tags: ['Legacy'],
      summary: 'Legacy get transaction.',
      description:
        'Bitcore Insight-compatible V1 transaction shape for Bitcoin-type\ncoins.\n\nLoad estimate: Medium; grows with inputs, outputs, scripts, and raw\ntransaction size.',
      operationId: 'getLegacyTransaction',
    },
  })
  .get('/api/v1/address/:address', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLegacyAddressParams,
    response: { 200: 'LegacyObject', default: 'ErrorResponse' },
    detail: {
      tags: ['Legacy'],
      summary: 'Legacy get address.',
      description:
        'Bitcore Insight-compatible V1 address shape for Bitcoin-type coins.\n\nLoad estimate: Variable; grows with address transaction count and\nlegacy response expansion.',
      operationId: 'getLegacyAddress',
    },
  })
  .get('/api/v1/utxo/:address', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLegacyUtxoParams,
    response: { 200: ApiModel.getLegacyUtxoResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Legacy'],
      summary: 'Legacy get address UTXOs.',
      description:
        'Bitcore Insight-compatible V1 UTXO list for Bitcoin-type coins.\n\nLoad estimate: Medium; grows with the number of unspent outputs.',
      operationId: 'getLegacyUtxo',
    },
  })
  .get('/api/v1/block/:blockId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLegacyBlockParams,
    response: { 200: 'LegacyObject', default: 'ErrorResponse' },
    detail: {
      tags: ['Legacy'],
      summary: 'Legacy get block by height or hash.',
      description:
        'Bitcore Insight-compatible V1 block shape for Bitcoin-type coins.\n\nLoad estimate: Medium to high; grows with block transaction count and\nlegacy payload size.',
      operationId: 'getLegacyBlock',
    },
  })
  .get('/api/v1/estimatefee/:blocks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.estimateLegacyFeeParams,
    response: { 200: 'ResultStringResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Legacy'],
      summary: 'Legacy estimate fee target.',
      description:
        'Bitcore Insight-compatible V1 fee estimate for Bitcoin-type coins.\n\nLoad estimate: Low; a small backend fee estimate lookup.',
      operationId: 'estimateLegacyFee',
    },
  })
  .get('/api/v1/sendtx/:hex', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.sendLegacyTransactionByGetParams,
    response: { 200: 'SendTransactionResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Legacy'],
      summary: 'Legacy broadcast transaction using the path.',
      description:
        'Bitcore Insight-compatible V1 broadcast route for Bitcoin-type coins.\n\nLoad estimate: High; validates and forwards to the backend, with cost\ngrowing with transaction size and backend mempool policy checks.',
      operationId: 'sendLegacyTransactionByGet',
    },
  })
  .post('/api/v1/sendtx', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SendTransactionResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Legacy'],
      summary: 'Legacy broadcast transaction using the request body.',
      description:
        'Bitcore Insight-compatible V1 broadcast route for Bitcoin-type coins.\n\nLoad estimate: High; validates and forwards to the backend, with cost\ngrowing with transaction size and backend mempool policy checks.',
      operationId: 'sendLegacyTransactionByPost',
    },
  })
