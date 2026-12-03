import { t, type UnwrapSchema } from 'elysia'

export const V1beta3Model = {
  CryptoBarsParams: t.Object({
    loc: t.UnionEnum(['us', 'us-1', 'us-2', 'eu-1', 'bs-1'], {
      description: 'Crypto location from where the historical market data is retrieved.',
      default: undefined,
    }),
  }),
  CryptoBarsQuery: t.Object({
    symbols: t.String(),
    timeframe: t.String(),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
  CryptoLatestBarsParams: t.Object({
    loc: t.UnionEnum(['us', 'us-1', 'us-2', 'eu-1', 'bs-1'], {
      description: 'Crypto location from where the latest market data is retrieved.',
      default: undefined,
    }),
  }),
  CryptoLatestBarsQuery: t.Object({ symbols: t.String() }),
  CryptoLatestOrderbooksParams: t.Object({
    loc: t.UnionEnum(['us', 'us-1', 'us-2', 'eu-1', 'bs-1'], {
      description: 'Crypto location from where the latest market data is retrieved.',
      default: undefined,
    }),
  }),
  CryptoLatestOrderbooksQuery: t.Object({ symbols: t.String() }),
  CryptoLatestQuotesParams: t.Object({
    loc: t.UnionEnum(['us', 'us-1', 'us-2', 'eu-1', 'bs-1'], {
      description: 'Crypto location from where the latest market data is retrieved.',
      default: undefined,
    }),
  }),
  CryptoLatestQuotesQuery: t.Object({ symbols: t.String() }),
  CryptoLatestTradesParams: t.Object({
    loc: t.UnionEnum(['us', 'us-1', 'us-2', 'eu-1', 'bs-1'], {
      description: 'Crypto location from where the latest market data is retrieved.',
      default: undefined,
    }),
  }),
  CryptoLatestTradesQuery: t.Object({ symbols: t.String() }),
  CryptoQuotesParams: t.Object({
    loc: t.UnionEnum(['us', 'us-1', 'us-2', 'eu-1', 'bs-1'], {
      description: 'Crypto location from where the historical market data is retrieved.',
      default: undefined,
    }),
  }),
  CryptoQuotesQuery: t.Object({
    symbols: t.String(),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
  CryptoSnapshotsParams: t.Object({
    loc: t.UnionEnum(['us', 'us-1', 'us-2', 'eu-1', 'bs-1'], {
      description: 'Crypto location from where the latest market data is retrieved.',
      default: undefined,
    }),
  }),
  CryptoSnapshotsQuery: t.Object({ symbols: t.String() }),
  CryptoTradesParams: t.Object({
    loc: t.UnionEnum(['us', 'us-1', 'us-2', 'eu-1', 'bs-1'], {
      description: 'Crypto location from where the historical market data is retrieved.',
      default: undefined,
    }),
  }),
  CryptoTradesQuery: t.Object({
    symbols: t.String(),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    page_token: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort data in ascending or descending order.',
        default: 'asc',
      }),
    ),
  }),
} as const

export type V1beta3Model = {
  [k in keyof typeof V1beta3Model]: UnwrapSchema<(typeof V1beta3Model)[k]>
}
