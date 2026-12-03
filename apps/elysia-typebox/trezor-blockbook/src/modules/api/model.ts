import { t, type UnwrapSchema } from 'elysia'
import {
  BalanceHistorySchema,
  FiatTickerSchema,
  LegacyObjectSchema,
  UtxoSchema,
} from '../../components/schemas'

export const ApiModel = {
  getBlockHashByHeightParams: t.Object({
    height: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  }),
  getBlockParams: t.Object({ blockId: t.String() }),
  getBlockQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
  }),
  getRawBlockParams: t.Object({ blockId: t.String() }),
  getBlockFiltersQuery: t.Object({
    scriptType: t.String(),
    lastN: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    from: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    to: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  getTransactionParams: t.Object({ txid: t.String() }),
  getTransactionQuery: t.Object({ spending: t.Optional(t.Boolean()) }),
  getTransactionSpecificParams: t.Object({ txid: t.String() }),
  getTransactionSpecificResponse200: t.Unknown(),
  getRawTransactionParams: t.Object({ txid: t.String() }),
  getRawTransactionResponse200: t.String(),
  sendTransactionByGetParams: t.Object({ hex: t.String({ pattern: '^[0-9a-fA-F]+$' }) }),
  getAddressParams: t.Object({ address: t.String() }),
  getAddressQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    from: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    to: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    details: t.Optional(
      t.UnionEnum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'], {
        default: 'txids',
      }),
    ),
    filter: t.Optional(
      t.Union([
        t.UnionEnum(['inputs', 'outputs'], { default: undefined }),
        t.Integer({ minimum: 0, maximum: 9007199254740991 }),
      ]),
    ),
    contract: t.Optional(t.String()),
    protocols: t.Optional(t.Array(t.String({ example: 'erc4626' }))),
    secondary: t.Optional(t.String({ example: 'usd' })),
    confirmedNonce: t.Optional(t.Boolean()),
  }),
  getXpubParams: t.Object({ xpub: t.String() }),
  getXpubQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    from: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    to: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    details: t.Optional(
      t.UnionEnum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'], {
        default: 'txids',
      }),
    ),
    tokens: t.Optional(t.UnionEnum(['nonzero', 'used', 'derived'], { default: 'nonzero' })),
    filter: t.Optional(
      t.Union([
        t.UnionEnum(['inputs', 'outputs'], { default: undefined }),
        t.Integer({ minimum: 0, maximum: 9007199254740991 }),
      ]),
    ),
    contract: t.Optional(t.String()),
    protocols: t.Optional(t.Array(t.String({ example: 'erc4626' }))),
    secondary: t.Optional(t.String({ example: 'usd' })),
    gap: t.Optional(t.Integer({ minimum: 0, maximum: 10000 })),
  }),
  getUtxoParams: t.Object({ descriptor: t.String() }),
  getUtxoQuery: t.Object({
    confirmed: t.Optional(t.Boolean()),
    gap: t.Optional(t.Integer({ minimum: 0, maximum: 10000 })),
  }),
  getUtxoResponse200: t.Array(UtxoSchema),
  getBalanceHistoryParams: t.Object({ descriptor: t.String() }),
  getBalanceHistoryQuery: t.Object({
    from: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    to: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fiatcurrency: t.Optional(t.String({ example: 'usd' })),
    groupBy: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    gap: t.Optional(t.Integer({ minimum: 0, maximum: 10000 })),
  }),
  getBalanceHistoryResponse200: t.Array(BalanceHistorySchema),
  getContractInfoParams: t.Object({ contract: t.String() }),
  getContractInfoQuery: t.Object({
    currency: t.Optional(t.String({ example: 'usd' })),
    protocols: t.Optional(t.Array(t.String({ example: 'erc4626' }))),
  }),
  estimateFeeParams: t.Object({ blocks: t.Integer({ minimum: 1, maximum: 9007199254740991 }) }),
  estimateFeeQuery: t.Object({ conservative: t.Optional(t.Boolean({ default: true })) }),
  getFeeStatsParams: t.Object({ blockId: t.String() }),
  getFiatTickerQuery: t.Object({
    currency: t.Optional(t.String({ example: 'usd' })),
    timestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    block: t.Optional(t.String()),
    token: t.Optional(t.String()),
  }),
  getFiatTickersForTimestampsQuery: t.Object({
    timestamp: t.String({ pattern: '^[0-9]+(,[0-9]+)*$', example: '1710000000,1720000000' }),
    currency: t.Optional(t.String({ example: 'usd' })),
    token: t.Optional(t.String()),
  }),
  getFiatTickersForTimestampsResponse200: t.Array(FiatTickerSchema),
  getFiatTickersListQuery: t.Object({
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    token: t.Optional(t.String()),
  }),
  getLegacyBlockHashByHeightParams: t.Object({
    height: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  }),
  getLegacyTransactionParams: t.Object({ txid: t.String() }),
  getLegacyAddressParams: t.Object({ address: t.String() }),
  getLegacyUtxoParams: t.Object({ address: t.String() }),
  getLegacyUtxoResponse200: t.Array(LegacyObjectSchema),
  getLegacyBlockParams: t.Object({ blockId: t.String() }),
  estimateLegacyFeeParams: t.Object({
    blocks: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  sendLegacyTransactionByGetParams: t.Object({ hex: t.String({ pattern: '^[0-9a-fA-F]+$' }) }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
