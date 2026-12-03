import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  SortSchema,
  StockAdjustmentSchema,
  StockAuctionFeedSchema,
  StockHistoricalFeedSchema,
  StockLatestFeedSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/stocks/:symbol/auctions',
    sValidator('param', z.object({ symbol: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockAuctionFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/bars',
    sValidator('param', z.object({ symbol: z.string() })),
    sValidator(
      'query',
      z.object({
        timeframe: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        adjustment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StockAdjustmentSchema).min(1),
          )
          .default(['raw'])
          .exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockHistoricalFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/bars/latest',
    sValidator('param', z.object({ symbol: z.string() })),
    sValidator(
      'query',
      z.object({
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/quotes',
    sValidator('param', z.object({ symbol: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockHistoricalFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/quotes/latest',
    sValidator('param', z.object({ symbol: z.string() })),
    sValidator(
      'query',
      z.object({
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/snapshot',
    sValidator('param', z.object({ symbol: z.string() })),
    sValidator(
      'query',
      z.object({
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/trades',
    sValidator('param', z.object({ symbol: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockHistoricalFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/trades/latest',
    sValidator('param', z.object({ symbol: z.string() })),
    sValidator(
      'query',
      z.object({
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/auctions',
    sValidator(
      'query',
      z.object({
        symbols: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockAuctionFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/bars',
    sValidator(
      'query',
      z.object({
        symbols: z.string(),
        timeframe: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        adjustment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StockAdjustmentSchema).min(1),
          )
          .default(['raw'])
          .exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockHistoricalFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/bars/latest',
    sValidator(
      'query',
      z.object({
        symbols: z.string(),
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/meta/conditions/:ticktype',
    sValidator('param', z.object({ ticktype: z.enum(['trade', 'quote']) })),
    sValidator('query', z.object({ tape: z.enum(['A', 'B', 'C']) })),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/meta/exchanges',
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/quotes',
    sValidator(
      'query',
      z.object({
        symbols: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockHistoricalFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/quotes/latest',
    sValidator(
      'query',
      z.object({
        symbols: z.string(),
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/snapshots',
    sValidator(
      'query',
      z.object({
        symbols: z.string(),
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/trades',
    sValidator(
      'query',
      z.object({
        symbols: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        asof: z.string().exactOptional(),
        feed: StockHistoricalFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/trades/latest',
    sValidator(
      'query',
      z.object({
        symbols: z.string(),
        feed: StockLatestFeedSchema.exactOptional(),
        currency: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'end-user-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
