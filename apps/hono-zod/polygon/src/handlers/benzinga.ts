import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const benzingaHandler = new Hono()
  .get(
    '/benzinga/v1/analyst-insights',
    sValidator(
      'query',
      z.object({
        date: z.string().exactOptional(),
        'date.any_of': z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        'last_updated.gt': z.string().exactOptional(),
        'last_updated.gte': z.string().exactOptional(),
        'last_updated.lt': z.string().exactOptional(),
        'last_updated.lte': z.string().exactOptional(),
        firm: z.string().exactOptional(),
        'firm.any_of': z.string().exactOptional(),
        'firm.gt': z.string().exactOptional(),
        'firm.gte': z.string().exactOptional(),
        'firm.lt': z.string().exactOptional(),
        'firm.lte': z.string().exactOptional(),
        rating_action: z.string().exactOptional(),
        'rating_action.any_of': z.string().exactOptional(),
        'rating_action.gt': z.string().exactOptional(),
        'rating_action.gte': z.string().exactOptional(),
        'rating_action.lt': z.string().exactOptional(),
        'rating_action.lte': z.string().exactOptional(),
        benzinga_firm_id: z.string().exactOptional(),
        'benzinga_firm_id.any_of': z.string().exactOptional(),
        'benzinga_firm_id.gt': z.string().exactOptional(),
        'benzinga_firm_id.gte': z.string().exactOptional(),
        'benzinga_firm_id.lt': z.string().exactOptional(),
        'benzinga_firm_id.lte': z.string().exactOptional(),
        benzinga_rating_id: z.string().exactOptional(),
        'benzinga_rating_id.any_of': z.string().exactOptional(),
        'benzinga_rating_id.gt': z.string().exactOptional(),
        'benzinga_rating_id.gte': z.string().exactOptional(),
        'benzinga_rating_id.lt': z.string().exactOptional(),
        'benzinga_rating_id.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('last_updated.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/analysts',
    sValidator(
      'query',
      z.object({
        benzinga_id: z.string().exactOptional(),
        'benzinga_id.any_of': z.string().exactOptional(),
        'benzinga_id.gt': z.string().exactOptional(),
        'benzinga_id.gte': z.string().exactOptional(),
        'benzinga_id.lt': z.string().exactOptional(),
        'benzinga_id.lte': z.string().exactOptional(),
        benzinga_firm_id: z.string().exactOptional(),
        'benzinga_firm_id.any_of': z.string().exactOptional(),
        'benzinga_firm_id.gt': z.string().exactOptional(),
        'benzinga_firm_id.gte': z.string().exactOptional(),
        'benzinga_firm_id.lt': z.string().exactOptional(),
        'benzinga_firm_id.lte': z.string().exactOptional(),
        firm_name: z.string().exactOptional(),
        'firm_name.any_of': z.string().exactOptional(),
        'firm_name.gt': z.string().exactOptional(),
        'firm_name.gte': z.string().exactOptional(),
        'firm_name.lt': z.string().exactOptional(),
        'firm_name.lte': z.string().exactOptional(),
        full_name: z.string().exactOptional(),
        'full_name.any_of': z.string().exactOptional(),
        'full_name.gt': z.string().exactOptional(),
        'full_name.gte': z.string().exactOptional(),
        'full_name.lt': z.string().exactOptional(),
        'full_name.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('full_name.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/bulls-bears-say',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        benzinga_id: z.string().exactOptional(),
        'benzinga_id.any_of': z.string().exactOptional(),
        'benzinga_id.gt': z.string().exactOptional(),
        'benzinga_id.gte': z.string().exactOptional(),
        'benzinga_id.lt': z.string().exactOptional(),
        'benzinga_id.lte': z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        'last_updated.gt': z.string().exactOptional(),
        'last_updated.gte': z.string().exactOptional(),
        'last_updated.lt': z.string().exactOptional(),
        'last_updated.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('ticker.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/consensus-ratings/:ticker',
    sValidator('param', z.object({ ticker: z.string() })),
    sValidator(
      'query',
      z.object({
        date: z.string().exactOptional(),
        'date.any_of': z.string().exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/earnings',
    sValidator(
      'query',
      z.object({
        date: z.string().exactOptional(),
        'date.any_of': z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        importance: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.any_of': z.string().exactOptional(),
        'importance.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        last_updated: z.string().exactOptional(),
        'last_updated.any_of': z.string().exactOptional(),
        'last_updated.gt': z.string().exactOptional(),
        'last_updated.gte': z.string().exactOptional(),
        'last_updated.lt': z.string().exactOptional(),
        'last_updated.lte': z.string().exactOptional(),
        date_status: z.string().exactOptional(),
        'date_status.any_of': z.string().exactOptional(),
        'date_status.gt': z.string().exactOptional(),
        'date_status.gte': z.string().exactOptional(),
        'date_status.lt': z.string().exactOptional(),
        'date_status.lte': z.string().exactOptional(),
        eps_surprise_percent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'eps_surprise_percent.any_of': z.string().exactOptional(),
        'eps_surprise_percent.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'eps_surprise_percent.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'eps_surprise_percent.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'eps_surprise_percent.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        revenue_surprise_percent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'revenue_surprise_percent.any_of': z.string().exactOptional(),
        'revenue_surprise_percent.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'revenue_surprise_percent.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'revenue_surprise_percent.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'revenue_surprise_percent.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.any_of': z.string().exactOptional(),
        'fiscal_year.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fiscal_period: z.string().exactOptional(),
        'fiscal_period.any_of': z.string().exactOptional(),
        'fiscal_period.gt': z.string().exactOptional(),
        'fiscal_period.gte': z.string().exactOptional(),
        'fiscal_period.lt': z.string().exactOptional(),
        'fiscal_period.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('last_updated.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/firms',
    sValidator(
      'query',
      z.object({
        benzinga_id: z.string().exactOptional(),
        'benzinga_id.any_of': z.string().exactOptional(),
        'benzinga_id.gt': z.string().exactOptional(),
        'benzinga_id.gte': z.string().exactOptional(),
        'benzinga_id.lt': z.string().exactOptional(),
        'benzinga_id.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('name.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/guidance',
    sValidator(
      'query',
      z.object({
        date: z.string().exactOptional(),
        'date.any_of': z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        positioning: z.string().exactOptional(),
        'positioning.any_of': z.string().exactOptional(),
        'positioning.gt': z.string().exactOptional(),
        'positioning.gte': z.string().exactOptional(),
        'positioning.lt': z.string().exactOptional(),
        'positioning.lte': z.string().exactOptional(),
        importance: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.any_of': z.string().exactOptional(),
        'importance.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        last_updated: z.string().exactOptional(),
        'last_updated.any_of': z.string().exactOptional(),
        'last_updated.gt': z.string().exactOptional(),
        'last_updated.gte': z.string().exactOptional(),
        'last_updated.lt': z.string().exactOptional(),
        'last_updated.lte': z.string().exactOptional(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.any_of': z.string().exactOptional(),
        'fiscal_year.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fiscal_period: z.string().exactOptional(),
        'fiscal_period.any_of': z.string().exactOptional(),
        'fiscal_period.gt': z.string().exactOptional(),
        'fiscal_period.gte': z.string().exactOptional(),
        'fiscal_period.lt': z.string().exactOptional(),
        'fiscal_period.lte': z.string().exactOptional(),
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
    '/benzinga/v1/ratings',
    sValidator(
      'query',
      z.object({
        date: z.string().exactOptional(),
        'date.any_of': z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        importance: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        last_updated: z.string().exactOptional(),
        'last_updated.gt': z.string().exactOptional(),
        'last_updated.gte': z.string().exactOptional(),
        'last_updated.lt': z.string().exactOptional(),
        'last_updated.lte': z.string().exactOptional(),
        rating_action: z.string().exactOptional(),
        'rating_action.any_of': z.string().exactOptional(),
        'rating_action.gt': z.string().exactOptional(),
        'rating_action.gte': z.string().exactOptional(),
        'rating_action.lt': z.string().exactOptional(),
        'rating_action.lte': z.string().exactOptional(),
        price_target_action: z.string().exactOptional(),
        'price_target_action.any_of': z.string().exactOptional(),
        'price_target_action.gt': z.string().exactOptional(),
        'price_target_action.gte': z.string().exactOptional(),
        'price_target_action.lt': z.string().exactOptional(),
        'price_target_action.lte': z.string().exactOptional(),
        benzinga_id: z.string().exactOptional(),
        'benzinga_id.any_of': z.string().exactOptional(),
        'benzinga_id.gt': z.string().exactOptional(),
        'benzinga_id.gte': z.string().exactOptional(),
        'benzinga_id.lt': z.string().exactOptional(),
        'benzinga_id.lte': z.string().exactOptional(),
        benzinga_analyst_id: z.string().exactOptional(),
        'benzinga_analyst_id.any_of': z.string().exactOptional(),
        'benzinga_analyst_id.gt': z.string().exactOptional(),
        'benzinga_analyst_id.gte': z.string().exactOptional(),
        'benzinga_analyst_id.lt': z.string().exactOptional(),
        'benzinga_analyst_id.lte': z.string().exactOptional(),
        benzinga_firm_id: z.string().exactOptional(),
        'benzinga_firm_id.any_of': z.string().exactOptional(),
        'benzinga_firm_id.gt': z.string().exactOptional(),
        'benzinga_firm_id.gte': z.string().exactOptional(),
        'benzinga_firm_id.lt': z.string().exactOptional(),
        'benzinga_firm_id.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('last_updated.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v2/news',
    sValidator(
      'query',
      z.object({
        published: z.string().exactOptional(),
        'published.gt': z.string().exactOptional(),
        'published.gte': z.string().exactOptional(),
        'published.lt': z.string().exactOptional(),
        'published.lte': z.string().exactOptional(),
        channels: z.string().exactOptional(),
        'channels.all_of': z.string().exactOptional(),
        'channels.any_of': z.string().exactOptional(),
        tags: z.string().exactOptional(),
        'tags.all_of': z.string().exactOptional(),
        'tags.any_of': z.string().exactOptional(),
        author: z.string().exactOptional(),
        'author.any_of': z.string().exactOptional(),
        'author.gt': z.string().exactOptional(),
        'author.gte': z.string().exactOptional(),
        'author.lt': z.string().exactOptional(),
        'author.lte': z.string().exactOptional(),
        stocks: z.string().exactOptional(),
        'stocks.all_of': z.string().exactOptional(),
        'stocks.any_of': z.string().exactOptional(),
        tickers: z.string().exactOptional(),
        'tickers.all_of': z.string().exactOptional(),
        'tickers.any_of': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('published.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
