import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/conversion/:from/:to',
    sValidator('param', z.object({ from: z.string(), to: z.string() })),
    sValidator(
      'query',
      z.object({
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .default(2)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/historic/crypto/:from/:to/:date',
    sValidator('param', z.object({ from: z.string(), to: z.string(), date: z.iso.date() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    '/v1/historic/forex/:from/:to/:date',
    sValidator('param', z.object({ from: z.string(), to: z.string(), date: z.iso.date() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    '/v1/indicators/ema/:cryptoTicker',
    sValidator('param', z.object({ cryptoTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:fxTicker',
    sValidator('param', z.object({ fxTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:indicesTicker',
    sValidator('param', z.object({ indicesTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:optionsTicker',
    sValidator('param', z.object({ optionsTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:stockTicker',
    sValidator('param', z.object({ stockTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:cryptoTicker',
    sValidator('param', z.object({ cryptoTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        short_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(12)
          .exactOptional(),
        long_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(26)
          .exactOptional(),
        signal_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:fxTicker',
    sValidator('param', z.object({ fxTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        short_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(12)
          .exactOptional(),
        long_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(26)
          .exactOptional(),
        signal_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:indicesTicker',
    sValidator('param', z.object({ indicesTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        short_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(12)
          .exactOptional(),
        long_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(26)
          .exactOptional(),
        signal_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:optionsTicker',
    sValidator('param', z.object({ optionsTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        short_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(12)
          .exactOptional(),
        long_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(26)
          .exactOptional(),
        signal_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:stockTicker',
    sValidator('param', z.object({ stockTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        short_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(12)
          .exactOptional(),
        long_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(26)
          .exactOptional(),
        signal_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:cryptoTicker',
    sValidator('param', z.object({ cryptoTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(14)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:fxTicker',
    sValidator('param', z.object({ fxTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(14)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:indicesTicker',
    sValidator('param', z.object({ indicesTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(14)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:optionsTicker',
    sValidator('param', z.object({ optionsTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(14)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:stockTicker',
    sValidator('param', z.object({ stockTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(14)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:cryptoTicker',
    sValidator('param', z.object({ cryptoTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:fxTicker',
    sValidator('param', z.object({ fxTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:indicesTicker',
    sValidator('param', z.object({ indicesTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:optionsTicker',
    sValidator('param', z.object({ optionsTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:stockTicker',
    sValidator('param', z.object({ stockTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        timespan: z
          .enum(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'])
          .default('day')
          .exactOptional(),
        adjusted: z.stringbool().default(true).exactOptional(),
        window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        series_type: z.enum(['open', 'high', 'low', 'close']).default('close').exactOptional(),
        expand_underlying: z.stringbool().default(false).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(5000),
          )
          .default(10)
          .exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/last/crypto/:from/:to',
    sValidator('param', z.object({ from: z.string(), to: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/last_quote/currencies/:from/:to',
    sValidator('param', z.object({ from: z.string(), to: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/marketstatus/now', (c) => { throw new Error('Not implemented') })
  .get('/v1/marketstatus/upcoming', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/open-close/crypto/:from/:to/:date',
    sValidator('param', z.object({ from: z.string(), to: z.string(), date: z.iso.date() })),
    sValidator('query', z.object({ adjusted: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/:indicesTicker/:date',
    sValidator('param', z.object({ indicesTicker: z.string(), date: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/:optionsTicker/:date',
    sValidator('param', z.object({ optionsTicker: z.string(), date: z.iso.date() })),
    sValidator('query', z.object({ adjusted: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/:stocksTicker/:date',
    sValidator('param', z.object({ stocksTicker: z.string(), date: z.iso.date() })),
    sValidator('query', z.object({ adjusted: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/ipos',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        us_code: z.string().exactOptional(),
        'us_code.any_of': z.string().exactOptional(),
        'us_code.gt': z.string().exactOptional(),
        'us_code.gte': z.string().exactOptional(),
        'us_code.lt': z.string().exactOptional(),
        'us_code.lte': z.string().exactOptional(),
        isin: z.string().exactOptional(),
        'isin.any_of': z.string().exactOptional(),
        'isin.gt': z.string().exactOptional(),
        'isin.gte': z.string().exactOptional(),
        'isin.lt': z.string().exactOptional(),
        'isin.lte': z.string().exactOptional(),
        listing_date: z.string().exactOptional(),
        'listing_date.gt': z.string().exactOptional(),
        'listing_date.gte': z.string().exactOptional(),
        'listing_date.lt': z.string().exactOptional(),
        'listing_date.lte': z.string().exactOptional(),
        ipo_status: z
          .enum([
            'direct_listing_process',
            'history',
            'new',
            'pending',
            'postponed',
            'rumor',
            'withdrawn',
          ])
          .exactOptional(),
        'ipo_status.any_of': z
          .enum([
            'direct_listing_process',
            'history',
            'new',
            'pending',
            'postponed',
            'rumor',
            'withdrawn',
          ])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
        sort: z.string().default('listing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings',
    sValidator(
      'query',
      z.object({
        type: z.enum(['10-K', '10-Q']).meta({ description: 'Filing Type' }).exactOptional(),
        filing_date: z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The date when the filing was filed in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        period_of_report_date: z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The period of report for the filing in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        has_xbrl: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
        'entities.company_data.name': z
          .string()
          .meta({ examples: ['Facebook Inc'] })
          .exactOptional(),
        'entities.company_data.cik': z
          .string()
          .meta({ description: 'Central Index Key (CIK) Number' })
          .exactOptional(),
        'entities.company_data.ticker': z.string().meta({ description: 'Ticker' }).exactOptional(),
        'entities.company_data.sic': z
          .string()
          .meta({ description: 'Standard Industrial Classification (SIC)' })
          .exactOptional(),
        'filing_date.gte': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The date when the filing was filed in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'filing_date.gt': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The date when the filing was filed in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'filing_date.lte': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The date when the filing was filed in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'filing_date.lt': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The date when the filing was filed in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'period_of_report_date.gte': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The period of report for the filing in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'period_of_report_date.gt': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The period of report for the filing in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'period_of_report_date.lte': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The period of report for the filing in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'period_of_report_date.lt': z
          .string()
          .regex(/^[0-9]{8}$/)
          .meta({
            description: 'The period of report for the filing in YYYYMMDD format.',
            examples: ['20210101'],
          })
          .exactOptional(),
        'entities.company_data.name.search': z.string().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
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
          .enum(['filing_date', 'period_of_report_date'])
          .default('filing_date')
          .meta({ examples: ['filing_date'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id',
    sValidator(
      'param',
      z.object({
        filing_id: z.string().meta({ description: 'Unique identifier for the filing.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id/files',
    sValidator(
      'param',
      z.object({
        filing_id: z.string().meta({ description: 'Unique identifier for the filing.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        sequence: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'File Sequence Number' })
          .exactOptional(),
        filename: z.string().meta({ description: 'The name for the file.' }).exactOptional(),
        'sequence.gte': z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'File Sequence Number' })
          .exactOptional(),
        'sequence.gt': z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'File Sequence Number' })
          .exactOptional(),
        'sequence.lte': z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'File Sequence Number' })
          .exactOptional(),
        'sequence.lt': z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'File Sequence Number' })
          .exactOptional(),
        'filename.gte': z.string().meta({ description: 'The name for the file.' }).exactOptional(),
        'filename.gt': z.string().meta({ description: 'The name for the file.' }).exactOptional(),
        'filename.lte': z.string().meta({ description: 'The name for the file.' }).exactOptional(),
        'filename.lt': z.string().meta({ description: 'The name for the file.' }).exactOptional(),
        order: z
          .enum(['asc', 'desc'])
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
          .enum(['sequence', 'filename'])
          .default('sequence')
          .meta({ examples: ['sequence'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id/files/:file_id',
    sValidator(
      'param',
      z.object({
        filing_id: z.string().meta({ description: 'Unique identifier for the filing.' }),
        file_id: z
          .string()
          .meta({
            description: 'An identifier unique to the filing for this data entry.',
            examples: ['1'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/related-companies/:ticker',
    sValidator('param', z.object({ ticker: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
