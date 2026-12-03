import { t, type UnwrapSchema } from 'elysia'

export const V2Model = {
  StockAuctionSingleParams: t.Object({ symbol: t.String() }),
  StockAuctionSingleQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    asof: t.Optional(t.String()),
    feed: t.Optional(t.String({ default: 'sip' })),
    currency: t.Optional(t.String()),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
  StockAuctionSingleHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockBarSingleParams: t.Object({ symbol: t.String() }),
  StockBarSingleQuery: t.Object({
    timeframe: t.String(),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    adjustment: t.Optional(
      t.Array(
        t.UnionEnum(['raw', 'split', 'dividend', 'spin-off', 'all'], {
          description: 'One adjustment applied to historical stock bars.',
          default: undefined,
        }),
        { minItems: 1, default: ['raw'] },
      ),
    ),
    asof: t.Optional(t.String()),
    feed: t.Optional(t.UnionEnum(['iex', 'otc', 'sip', 'boats'], { default: 'sip' })),
    currency: t.Optional(t.String()),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
  StockBarSingleHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockLatestBarSingleParams: t.Object({ symbol: t.String() }),
  StockLatestBarSingleQuery: t.Object({
    feed: t.Optional(
      t.UnionEnum(['delayed_sip', 'iex', 'otc', 'sip', 'boats', 'overnight'], {
        default: undefined,
      }),
    ),
    currency: t.Optional(t.String()),
  }),
  StockLatestBarSingleHeaders: t.Object({
    'end-user-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  StockQuoteSingleParams: t.Object({ symbol: t.String() }),
  StockQuoteSingleQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    asof: t.Optional(t.String()),
    feed: t.Optional(t.UnionEnum(['iex', 'otc', 'sip', 'boats'], { default: 'sip' })),
    currency: t.Optional(t.String()),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
  StockQuoteSingleHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockLatestQuoteSingleParams: t.Object({ symbol: t.String() }),
  StockLatestQuoteSingleQuery: t.Object({
    feed: t.Optional(
      t.UnionEnum(['delayed_sip', 'iex', 'otc', 'sip', 'boats', 'overnight'], {
        default: undefined,
      }),
    ),
    currency: t.Optional(t.String()),
  }),
  StockLatestQuoteSingleHeaders: t.Object({
    'end-user-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  StockSnapshotSingleParams: t.Object({ symbol: t.String() }),
  StockSnapshotSingleQuery: t.Object({
    feed: t.Optional(
      t.UnionEnum(['delayed_sip', 'iex', 'otc', 'sip', 'boats', 'overnight'], {
        default: undefined,
      }),
    ),
    currency: t.Optional(t.String()),
  }),
  StockSnapshotSingleHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockTradeSingleParams: t.Object({ symbol: t.String() }),
  StockTradeSingleQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    asof: t.Optional(t.String()),
    feed: t.Optional(t.UnionEnum(['iex', 'otc', 'sip', 'boats'], { default: 'sip' })),
    currency: t.Optional(t.String()),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
  StockTradeSingleHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockLatestTradeSingleParams: t.Object({ symbol: t.String() }),
  StockLatestTradeSingleQuery: t.Object({
    feed: t.Optional(
      t.UnionEnum(['delayed_sip', 'iex', 'otc', 'sip', 'boats', 'overnight'], {
        default: undefined,
      }),
    ),
    currency: t.Optional(t.String()),
  }),
  StockLatestTradeSingleHeaders: t.Object({
    'end-user-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  StockAuctionsQuery: t.Object({
    symbols: t.String(),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    asof: t.Optional(t.String()),
    feed: t.Optional(t.String({ default: 'sip' })),
    currency: t.Optional(t.String()),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
  StockAuctionsHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockBarsQuery: t.Object({
    symbols: t.String(),
    timeframe: t.String(),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    adjustment: t.Optional(
      t.Array(
        t.UnionEnum(['raw', 'split', 'dividend', 'spin-off', 'all'], {
          description: 'One adjustment applied to historical stock bars.',
          default: undefined,
        }),
        { minItems: 1, default: ['raw'] },
      ),
    ),
    asof: t.Optional(t.String()),
    feed: t.Optional(t.UnionEnum(['iex', 'otc', 'sip', 'boats'], { default: 'sip' })),
    currency: t.Optional(t.String()),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
  StockBarsHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockLatestBarsQuery: t.Object({
    symbols: t.String(),
    feed: t.Optional(
      t.UnionEnum(['delayed_sip', 'iex', 'otc', 'sip', 'boats', 'overnight'], {
        default: undefined,
      }),
    ),
    currency: t.Optional(t.String()),
  }),
  StockLatestBarsHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockMetaConditionsParams: t.Object({
    ticktype: t.UnionEnum(['trade', 'quote'], { default: undefined }),
  }),
  StockMetaConditionsQuery: t.Object({
    tape: t.UnionEnum(['A', 'B', 'C'], { default: undefined }),
  }),
  StockMetaConditionsHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockMetaExchangesHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockQuotesQuery: t.Object({
    symbols: t.String(),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    asof: t.Optional(t.String()),
    feed: t.Optional(t.UnionEnum(['iex', 'otc', 'sip', 'boats'], { default: 'sip' })),
    currency: t.Optional(t.String()),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
  StockQuotesHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockLatestQuotesQuery: t.Object({
    symbols: t.String(),
    feed: t.Optional(
      t.UnionEnum(['delayed_sip', 'iex', 'otc', 'sip', 'boats', 'overnight'], {
        default: undefined,
      }),
    ),
    currency: t.Optional(t.String()),
  }),
  StockLatestQuotesHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockSnapshotsQuery: t.Object({
    symbols: t.String(),
    feed: t.Optional(
      t.UnionEnum(['delayed_sip', 'iex', 'otc', 'sip', 'boats', 'overnight'], {
        default: undefined,
      }),
    ),
    currency: t.Optional(t.String()),
  }),
  StockSnapshotsHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockTradesQuery: t.Object({
    symbols: t.String(),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    asof: t.Optional(t.String()),
    feed: t.Optional(t.UnionEnum(['iex', 'otc', 'sip', 'boats'], { default: 'sip' })),
    currency: t.Optional(t.String()),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
  StockTradesHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
  StockLatestTradesQuery: t.Object({
    symbols: t.String(),
    feed: t.Optional(
      t.UnionEnum(['delayed_sip', 'iex', 'otc', 'sip', 'boats', 'overnight'], {
        default: undefined,
      }),
    ),
    currency: t.Optional(t.String()),
  }),
  StockLatestTradesHeaders: t.Object({ 'end-user-id': t.Optional(t.String({ format: 'uuid' })) }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
