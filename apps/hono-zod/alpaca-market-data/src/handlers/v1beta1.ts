import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CorporateActionEventTypeSchema,
  EventIdSchema,
  MarketTypeSchema,
  OptionFeedSchema,
  SortSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/events/corporate-actions',
    sValidator(
      'query',
      z.object({
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CorporateActionEventTypeSchema),
          )
          .exactOptional(),
        region: z.enum(['all', 'us', 'non_us']).default('all').exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: EventIdSchema.exactOptional(),
        until_id: EventIdSchema.exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'last-event-id': EventIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/fixed_income/latest/prices',
    sValidator('query', z.object({ isins: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/fixed_income/latest/quotes',
    sValidator(
      'query',
      z.object({
        isins: z.string(),
        trade_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/logos/:symbol',
    sValidator('param', z.object({ symbol: z.string() })),
    sValidator('query', z.object({ placeholder: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/news',
    sValidator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['AAPL,TSLA,BTCUSD'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        include_content: z.stringbool().exactOptional(),
        exclude_contentless: z.stringbool().exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/bars',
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
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/meta/conditions/:ticktype',
    sValidator('param', z.object({ ticktype: z.enum(['trade', 'quote']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1beta1/options/meta/exchanges', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1beta1/options/quotes/latest',
    sValidator('query', z.object({ symbols: z.string(), feed: OptionFeedSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/snapshots',
    sValidator(
      'query',
      z.object({
        symbols: z.string(),
        feed: OptionFeedSchema.exactOptional(),
        updated_since: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/snapshots/:underlying_symbol',
    sValidator('param', z.object({ underlying_symbol: z.string() })),
    sValidator(
      'query',
      z.object({
        feed: OptionFeedSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        updated_since: z.iso.datetime({ offset: true }).exactOptional(),
        page_token: z.string().exactOptional(),
        type: z.enum(['call', 'put']).exactOptional(),
        strike_price_gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        strike_price_lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        expiration_date: z.iso.date().exactOptional(),
        expiration_date_gte: z.iso.date().exactOptional(),
        expiration_date_lte: z.iso.date().exactOptional(),
        root_symbol: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/trades',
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
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/options/trades/latest',
    sValidator('query', z.object({ symbols: z.string(), feed: OptionFeedSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/screener/:market_type/movers',
    sValidator('param', z.object({ market_type: MarketTypeSchema })),
    sValidator(
      'query',
      z.object({
        top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(50),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/screener/stocks/most-actives',
    sValidator(
      'query',
      z.object({
        by: z.enum(['volume', 'trades']).default('volume').exactOptional(),
        top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
