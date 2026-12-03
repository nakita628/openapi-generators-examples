import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v2Handler = new Hono()
  .get(
    '/v2/aggs/grouped/locale/global/market/crypto/:date',
    sValidator('param', z.object({ date: z.string() })),
    sValidator('query', z.object({ adjusted: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/grouped/locale/global/market/fx/:date',
    sValidator('param', z.object({ date: z.string() })),
    sValidator('query', z.object({ adjusted: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/grouped/locale/us/market/stocks/:date',
    sValidator('param', z.object({ date: z.string() })),
    sValidator(
      'query',
      z.object({
        adjusted: z.stringbool().exactOptional(),
        include_otc: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:cryptoTicker/prev',
    sValidator('param', z.object({ cryptoTicker: z.string() })),
    sValidator('query', z.object({ adjusted: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:cryptoTicker/range/:multiplier/:timespan/:from/:to',
    sValidator(
      'param',
      z.object({
        cryptoTicker: z.string(),
        multiplier: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
        from: z.string(),
        to: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        adjusted: z.stringbool().exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:forexTicker/prev',
    sValidator('param', z.object({ forexTicker: z.string() })),
    sValidator('query', z.object({ adjusted: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:forexTicker/range/:multiplier/:timespan/:from/:to',
    sValidator(
      'param',
      z.object({
        forexTicker: z.string(),
        multiplier: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
        from: z.string(),
        to: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        adjusted: z.stringbool().exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:indicesTicker/prev',
    sValidator('param', z.object({ indicesTicker: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:indicesTicker/range/:multiplier/:timespan/:from/:to',
    sValidator(
      'param',
      z.object({
        indicesTicker: z.string(),
        multiplier: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
        from: z.string(),
        to: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        sort: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:optionsTicker/prev',
    sValidator('param', z.object({ optionsTicker: z.string() })),
    sValidator('query', z.object({ adjusted: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:optionsTicker/range/:multiplier/:timespan/:from/:to',
    sValidator(
      'param',
      z.object({
        optionsTicker: z.string(),
        multiplier: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
        from: z.string(),
        to: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        adjusted: z.stringbool().exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:stocksTicker/prev',
    sValidator('param', z.object({ stocksTicker: z.string() })),
    sValidator('query', z.object({ adjusted: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/aggs/ticker/:stocksTicker/range/:multiplier/:timespan/:from/:to',
    sValidator(
      'param',
      z.object({
        stocksTicker: z.string(),
        multiplier: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        timespan: z.enum(['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
        from: z.string(),
        to: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        adjusted: z.stringbool().exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/last/nbbo/:stocksTicker',
    sValidator('param', z.object({ stocksTicker: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/last/trade/:optionsTicker',
    sValidator('param', z.object({ optionsTicker: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/last/trade/:stocksTicker',
    sValidator('param', z.object({ stocksTicker: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reference/news',
    sValidator(
      'query',
      z.object({
        ticker: z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' })
          .exactOptional(),
        published_utc: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        'ticker.gte': z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' })
          .exactOptional(),
        'ticker.gt': z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' })
          .exactOptional(),
        'ticker.lte': z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' })
          .exactOptional(),
        'ticker.lt': z
          .string()
          .meta({ description: 'The exchange symbol that this item is traded under.' })
          .exactOptional(),
        'published_utc.gte': z
          .union([z.iso.datetime({ offset: true }), z.iso.date()])
          .exactOptional(),
        'published_utc.gt': z
          .union([z.iso.datetime({ offset: true }), z.iso.date()])
          .exactOptional(),
        'published_utc.lte': z
          .union([z.iso.datetime({ offset: true }), z.iso.date()])
          .exactOptional(),
        'published_utc.lt': z
          .union([z.iso.datetime({ offset: true }), z.iso.date()])
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .literal('published_utc')
          .default('published_utc')
          .meta({ examples: ['published_utc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/crypto/tickers',
    sValidator(
      'query',
      z.object({
        tickers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/crypto/tickers/:ticker',
    sValidator('param', z.object({ ticker: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/crypto/tickers/:ticker/book',
    sValidator('param', z.object({ ticker: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/crypto/:direction',
    sValidator('param', z.object({ direction: z.enum(['gainers', 'losers']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/forex/tickers',
    sValidator(
      'query',
      z.object({
        tickers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/forex/tickers/:ticker',
    sValidator('param', z.object({ ticker: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/global/markets/forex/:direction',
    sValidator('param', z.object({ direction: z.enum(['gainers', 'losers']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/us/markets/stocks/tickers',
    sValidator(
      'query',
      z.object({
        tickers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_otc: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/us/markets/stocks/tickers/:stocksTicker',
    sValidator('param', z.object({ stocksTicker: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/snapshot/locale/us/markets/stocks/:direction',
    sValidator('param', z.object({ direction: z.enum(['gainers', 'losers']) })),
    sValidator('query', z.object({ include_otc: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/ticks/stocks/nbbo/:ticker/:date',
    sValidator('param', z.object({ ticker: z.string(), date: z.iso.date() })),
    sValidator(
      'query',
      z.object({
        timestamp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        timestampLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        reverse: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/ticks/stocks/trades/:ticker/:date',
    sValidator('param', z.object({ ticker: z.string(), date: z.iso.date() })),
    sValidator(
      'query',
      z.object({
        timestamp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        timestampLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        reverse: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
