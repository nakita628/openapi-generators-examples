import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const optionsHandler = new Hono()
  .get(
    '/options/v1/admin-messages',
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        exchange: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.string().default('timestamp.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/analytics',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        underlying_ticker: z.string().exactOptional(),
        'underlying_ticker.any_of': z.string().exactOptional(),
        expiration_date: z.string().exactOptional(),
        contract_type: z.enum(['call', 'put']).exactOptional(),
        'contract_type.any_of': z.enum(['call', 'put']).exactOptional(),
        date: z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.string().default('date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/analytics/expiration',
    sValidator(
      'query',
      z.object({
        underlying_ticker: z.string().exactOptional(),
        'underlying_ticker.any_of': z.string().exactOptional(),
        expiration_date: z.string().exactOptional(),
        'expiration_date.gt': z.string().exactOptional(),
        'expiration_date.gte': z.string().exactOptional(),
        'expiration_date.lt': z.string().exactOptional(),
        'expiration_date.lte': z.string().exactOptional(),
        date: z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/analytics/strike',
    sValidator(
      'query',
      z.object({
        underlying_ticker: z.string().exactOptional(),
        'underlying_ticker.any_of': z.string().exactOptional(),
        strike_price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'strike_price.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'strike_price.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'strike_price.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'strike_price.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        date: z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.string().default('date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/analytics/underlying',
    sValidator(
      'query',
      z.object({
        underlying_ticker: z.string().exactOptional(),
        'underlying_ticker.any_of': z.string().exactOptional(),
        date: z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/exchanges',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/open-interest',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        root: z.string().exactOptional(),
        'root.any_of': z.string().exactOptional(),
        'root.gt': z.string().exactOptional(),
        'root.gte': z.string().exactOptional(),
        'root.lt': z.string().exactOptional(),
        'root.lte': z.string().exactOptional(),
        contract_type: z.enum(['call', 'put']).exactOptional(),
        'contract_type.any_of': z.enum(['call', 'put']).exactOptional(),
        expiration_date: z.string().exactOptional(),
        'expiration_date.gt': z.string().exactOptional(),
        'expiration_date.gte': z.string().exactOptional(),
        'expiration_date.lt': z.string().exactOptional(),
        'expiration_date.lte': z.string().exactOptional(),
        date: z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/open-interest/underlying',
    sValidator(
      'query',
      z.object({
        underlying_ticker: z.string().exactOptional(),
        'underlying_ticker.any_of': z.string().exactOptional(),
        'underlying_ticker.gt': z.string().exactOptional(),
        'underlying_ticker.gte': z.string().exactOptional(),
        'underlying_ticker.lt': z.string().exactOptional(),
        'underlying_ticker.lte': z.string().exactOptional(),
        date: z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/unusual-trades',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        sip_timestamp: z.string().exactOptional(),
        'sip_timestamp.gt': z.string().exactOptional(),
        'sip_timestamp.gte': z.string().exactOptional(),
        'sip_timestamp.lt': z.string().exactOptional(),
        'sip_timestamp.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('sip_timestamp.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v3/quotes/:ticker',
    sValidator('param', z.object({ ticker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.string().default('timestamp.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v3/trades/:ticker',
    sValidator('param', z.object({ ticker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.string().default('timestamp.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
