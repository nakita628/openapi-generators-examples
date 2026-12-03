import { t, type UnwrapSchema } from 'elysia'

export const V3Model = {
  StockV3BarsParams: t.Object({
    feed: t.UnionEnum(['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'], { default: undefined }),
  }),
  StockV3BarsQuery: t.Object({
    symbols: t.String(),
    timeframe: t.String(),
    start: t.Union([t.Date(), t.Date()]),
    end: t.Optional(t.Union([t.Date(), t.Date()])),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    page_token: t.Optional(t.String()),
  }),
  StockV3LatestBarsParams: t.Object({
    feed: t.UnionEnum(['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'], { default: undefined }),
  }),
  StockV3LatestBarsQuery: t.Object({ symbols: t.String() }),
  StockV3LatestQuotesParams: t.Object({
    feed: t.UnionEnum(['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'], { default: undefined }),
  }),
  StockV3LatestQuotesQuery: t.Object({ symbols: t.String() }),
  StockV3LatestTradesParams: t.Object({
    feed: t.UnionEnum(['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'], { default: undefined }),
  }),
  StockV3LatestTradesQuery: t.Object({ symbols: t.String() }),
  StockV3QuotesParams: t.Object({
    feed: t.UnionEnum(['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'], { default: undefined }),
  }),
  StockV3QuotesQuery: t.Object({
    symbols: t.String(),
    start: t.Union([t.Date(), t.Date()]),
    end: t.Optional(t.Union([t.Date(), t.Date()])),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    page_token: t.Optional(t.String()),
  }),
  StockV3SnapshotsParams: t.Object({
    feed: t.UnionEnum(['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'], { default: undefined }),
  }),
  StockV3SnapshotsQuery: t.Object({ symbols: t.String() }),
  StockV3TradesParams: t.Object({
    feed: t.UnionEnum(['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'], { default: undefined }),
  }),
  StockV3TradesQuery: t.Object({
    symbols: t.String(),
    start: t.Union([t.Date(), t.Date()]),
    end: t.Optional(t.Union([t.Date(), t.Date()])),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    page_token: t.Optional(t.String()),
  }),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
