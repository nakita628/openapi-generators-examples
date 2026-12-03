import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SortSchema, StockV3HistoricalFeedSchema, StockV3LatestFeedSchema } from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/stocks/:feed/bars',
    sValidator('param', z.object({ feed: StockV3HistoricalFeedSchema })),
    sValidator(
      'query',
      z.object({
        symbols: z.string(),
        timeframe: z.string(),
        start: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
        end: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/latest/bars',
    sValidator('param', z.object({ feed: StockV3LatestFeedSchema })),
    sValidator('query', z.object({ symbols: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/latest/quotes',
    sValidator('param', z.object({ feed: StockV3LatestFeedSchema })),
    sValidator('query', z.object({ symbols: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/latest/trades',
    sValidator('param', z.object({ feed: StockV3LatestFeedSchema })),
    sValidator('query', z.object({ symbols: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/quotes',
    sValidator('param', z.object({ feed: StockV3HistoricalFeedSchema })),
    sValidator(
      'query',
      z.object({
        symbols: z.string(),
        start: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
        end: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/snapshots',
    sValidator('param', z.object({ feed: StockV3LatestFeedSchema })),
    sValidator('query', z.object({ symbols: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/trades',
    sValidator('param', z.object({ feed: StockV3HistoricalFeedSchema })),
    sValidator(
      'query',
      z.object({
        symbols: z.string(),
        start: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
        end: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
