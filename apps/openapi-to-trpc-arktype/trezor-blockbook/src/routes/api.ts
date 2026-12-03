import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  AvailableVsCurrenciesSchema,
  BalanceHistorySchema,
  BlockFiltersSchema,
  BlockHashResponseSchema,
  BlockRawSchema,
  BlockSchema,
  ContractInfoResultSchema,
  FeeStatsSchema,
  FiatTickerSchema,
  LegacyObjectSchema,
  ResultStringResponseSchema,
  SendTransactionResponseSchema,
  SystemInfoSchema,
  TxSchema,
  UtxoSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiStatus: t.procedure.output(SystemInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi: t.procedure.output(SystemInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2BlockIndexHeight: t.procedure
    .input(type({ height: 'number.integer >= 0' }))
    .output(BlockHashResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BlockBlockId: t.procedure
    .input(
      type({
        blockId: 'string',
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(BlockSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RawblockBlockId: t.procedure
    .input(type({ blockId: 'string' }))
    .output(BlockRawSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BlockFilters: t.procedure
    .input(
      type({
        scriptType: 'string',
        'lastN?': 'number.integer >= 1',
        'from?': 'number.integer >= 0',
        'to?': 'number.integer >= 0',
      }),
    )
    .output(BlockFiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TxTxid: t.procedure
    .input(type({ txid: 'string', 'spending?': 'boolean' }))
    .output(TxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TxSpecificTxid: t.procedure
    .input(type({ txid: 'string' }))
    .output(type('unknown').describe('Arbitrary chain-specific transaction payload.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRawtxTxid: t.procedure
    .input(type({ txid: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SendtxHex: t.procedure
    .input(type({ hex: type('string').and(/^[0-9a-fA-F]+$/) }))
    .output(SendTransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Sendtx: t.procedure.output(SendTransactionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AddressAddress: t.procedure
    .input(
      type({
        address: 'string',
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'from?': 'number.integer >= 0',
        'to?': 'number.integer >= 0',
        'details?': "'basic' | 'tokens' | 'tokenBalances' | 'txids' | 'txslight' | 'txs'",
        'filter?': "'inputs' | 'outputs' | number.integer >= 0",
        'contract?': 'string',
        'protocols?': 'string[]',
        'secondary?': 'string',
        'confirmedNonce?': 'boolean',
      }),
    )
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2XpubXpub: t.procedure
    .input(
      type({
        xpub: 'string',
        'page?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'from?': 'number.integer >= 0',
        'to?': 'number.integer >= 0',
        'details?': "'basic' | 'tokens' | 'tokenBalances' | 'txids' | 'txslight' | 'txs'",
        'tokens?': "'nonzero' | 'used' | 'derived'",
        'filter?': "'inputs' | 'outputs' | number.integer >= 0",
        'contract?': 'string',
        'protocols?': 'string[]',
        'secondary?': 'string',
        'gap?': 'number.integer >= 0 & number.integer <= 10000',
      }),
    )
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UtxoDescriptor: t.procedure
    .input(
      type({
        descriptor: 'string',
        'confirmed?': 'boolean',
        'gap?': 'number.integer >= 0 & number.integer <= 10000',
      }),
    )
    .output(type(UtxoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BalancehistoryDescriptor: t.procedure
    .input(
      type({
        descriptor: 'string',
        'from?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'to?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiatcurrency?': 'string',
        'groupBy?': 'number.integer >= 1',
        'gap?': 'number.integer >= 0 & number.integer <= 10000',
      }),
    )
    .output(type(BalanceHistorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContractContract: t.procedure
    .input(type({ contract: 'string', 'currency?': 'string', 'protocols?': 'string[]' }))
    .output(ContractInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EstimatefeeBlocks: t.procedure
    .input(type({ blocks: 'number.integer >= 1', 'conservative?': 'boolean' }))
    .output(ResultStringResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FeestatsBlockId: t.procedure
    .input(type({ blockId: 'string' }))
    .output(FeeStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tickers: t.procedure
    .input(
      type({
        'currency?': 'string',
        'timestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'block?': 'string',
        'token?': 'string',
      }),
    )
    .output(FiatTickerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MultiTickers: t.procedure
    .input(
      type({
        timestamp: type('string').and(/^[0-9]+(,[0-9]+)*$/),
        'currency?': 'string',
        'token?': 'string',
      }),
    )
    .output(type(FiatTickerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TickersList: t.procedure
    .input(
      type({
        timestamp: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'token?': 'string',
      }),
    )
    .output(AvailableVsCurrenciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlockIndexHeight: t.procedure
    .input(type({ height: 'number.integer >= 0' }))
    .output(BlockHashResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TxTxid: t.procedure
    .input(type({ txid: 'string' }))
    .output(LegacyObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AddressAddress: t.procedure
    .input(type({ address: 'string' }))
    .output(LegacyObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UtxoAddress: t.procedure
    .input(type({ address: 'string' }))
    .output(type(LegacyObjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlockBlockId: t.procedure
    .input(type({ blockId: 'string' }))
    .output(LegacyObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EstimatefeeBlocks: t.procedure
    .input(type({ blocks: 'number.integer >= 1' }))
    .output(ResultStringResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SendtxHex: t.procedure
    .input(type({ hex: type('string').and(/^[0-9a-fA-F]+$/) }))
    .output(SendTransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Sendtx: t.procedure.output(SendTransactionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
