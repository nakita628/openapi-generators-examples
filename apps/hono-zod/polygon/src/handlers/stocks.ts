import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const stocksHandler = new Hono()
  .get(
    '/stocks/dev/trades/:ticker',
    sValidator('param', z.object({ ticker: z.string() })),
    sValidator(
      'query',
      z.object({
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
    '/stocks/filings/10-K/vX/sections',
    sValidator(
      'query',
      z.object({
        cik: z.string().exactOptional(),
        'cik.any_of': z.string().exactOptional(),
        'cik.gt': z.string().exactOptional(),
        'cik.gte': z.string().exactOptional(),
        'cik.lt': z.string().exactOptional(),
        'cik.lte': z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        section: z.enum(['business', 'risk_factors']).exactOptional(),
        'section.any_of': z.enum(['business', 'risk_factors']).exactOptional(),
        filing_date: z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        period_end: z.string().exactOptional(),
        'period_end.gt': z.string().exactOptional(),
        'period_end.gte': z.string().exactOptional(),
        'period_end.lt': z.string().exactOptional(),
        'period_end.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        sort: z.string().default('period_end.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/10-K/vX_0/sections',
    sValidator(
      'query',
      z.object({
        cik: z.string().exactOptional(),
        'cik.any_of': z.string().exactOptional(),
        'cik.gt': z.string().exactOptional(),
        'cik.gte': z.string().exactOptional(),
        'cik.lt': z.string().exactOptional(),
        'cik.lte': z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        section: z.enum(['business', 'risk_factors']).exactOptional(),
        'section.any_of': z.enum(['business', 'risk_factors']).exactOptional(),
        filing_date: z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        period_end: z.string().exactOptional(),
        'period_end.gt': z.string().exactOptional(),
        'period_end.gte': z.string().exactOptional(),
        'period_end.lt': z.string().exactOptional(),
        'period_end.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        sort: z.string().default('period_end.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/8-K/vX/disclosures',
    sValidator(
      'query',
      z.object({
        cik: z.string().exactOptional(),
        'cik.any_of': z.string().exactOptional(),
        tickers: z.string().exactOptional(),
        'tickers.all_of': z.string().exactOptional(),
        'tickers.any_of': z.string().exactOptional(),
        filing_date: z.string().exactOptional(),
        'filing_date.any_of': z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        tertiary_category: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/8-K/vX/text',
    sValidator(
      'query',
      z.object({
        cik: z.string().exactOptional(),
        'cik.any_of': z.string().exactOptional(),
        'cik.gt': z.string().exactOptional(),
        'cik.gte': z.string().exactOptional(),
        'cik.lt': z.string().exactOptional(),
        'cik.lte': z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        form_type: z.string().exactOptional(),
        'form_type.any_of': z.string().exactOptional(),
        'form_type.gt': z.string().exactOptional(),
        'form_type.gte': z.string().exactOptional(),
        'form_type.lt': z.string().exactOptional(),
        'form_type.lte': z.string().exactOptional(),
        filing_date: z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/vX/13-F',
    sValidator(
      'query',
      z.object({
        filer_cik: z.string().exactOptional(),
        'filer_cik.any_of': z.string().exactOptional(),
        filing_date: z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/vX/form-3',
    sValidator(
      'query',
      z.object({
        issuer_cik: z.string().exactOptional(),
        'issuer_cik.any_of': z.string().exactOptional(),
        owner_cik: z.string().exactOptional(),
        'owner_cik.any_of': z.string().exactOptional(),
        tickers: z.string().exactOptional(),
        'tickers.all_of': z.string().exactOptional(),
        'tickers.any_of': z.string().exactOptional(),
        form_type: z.string().exactOptional(),
        filing_date: z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/vX/form-4',
    sValidator(
      'query',
      z.object({
        issuer_cik: z.string().exactOptional(),
        'issuer_cik.any_of': z.string().exactOptional(),
        owner_cik: z.string().exactOptional(),
        'owner_cik.any_of': z.string().exactOptional(),
        tickers: z.string().exactOptional(),
        'tickers.all_of': z.string().exactOptional(),
        'tickers.any_of': z.string().exactOptional(),
        form_type: z.string().exactOptional(),
        filing_date: z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        transaction_code: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/vX/form-5',
    sValidator(
      'query',
      z.object({
        issuer_cik: z.string().exactOptional(),
        'issuer_cik.any_of': z.string().exactOptional(),
        owner_cik: z.string().exactOptional(),
        'owner_cik.any_of': z.string().exactOptional(),
        tickers: z.string().exactOptional(),
        'tickers.all_of': z.string().exactOptional(),
        'tickers.any_of': z.string().exactOptional(),
        form_type: z.string().exactOptional(),
        filing_date: z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        transaction_code: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/vX/index',
    sValidator(
      'query',
      z.object({
        cik: z.string().exactOptional(),
        'cik.any_of': z.string().exactOptional(),
        'cik.gt': z.string().exactOptional(),
        'cik.gte': z.string().exactOptional(),
        'cik.lt': z.string().exactOptional(),
        'cik.lte': z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        form_type: z.string().exactOptional(),
        'form_type.any_of': z.string().exactOptional(),
        'form_type.gt': z.string().exactOptional(),
        'form_type.gte': z.string().exactOptional(),
        'form_type.lt': z.string().exactOptional(),
        'form_type.lte': z.string().exactOptional(),
        filing_date: z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/filings/vX/risk-factors',
    sValidator(
      'query',
      z.object({
        filing_date: z.string().exactOptional(),
        'filing_date.any_of': z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        cik: z.string().exactOptional(),
        'cik.any_of': z.string().exactOptional(),
        'cik.gt': z.string().exactOptional(),
        'cik.gte': z.string().exactOptional(),
        'cik.lt': z.string().exactOptional(),
        'cik.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/financials/v1/balance-sheets',
    sValidator(
      'query',
      z.object({
        cik: z.string().exactOptional(),
        'cik.any_of': z.string().exactOptional(),
        'cik.gt': z.string().exactOptional(),
        'cik.gte': z.string().exactOptional(),
        'cik.lt': z.string().exactOptional(),
        'cik.lte': z.string().exactOptional(),
        tickers: z.string().exactOptional(),
        'tickers.all_of': z.string().exactOptional(),
        'tickers.any_of': z.string().exactOptional(),
        period_end: z.string().exactOptional(),
        'period_end.gt': z.string().exactOptional(),
        'period_end.gte': z.string().exactOptional(),
        'period_end.lt': z.string().exactOptional(),
        'period_end.lte': z.string().exactOptional(),
        filing_date: z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fiscal_quarter: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_quarter.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_quarter.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_quarter.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_quarter.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        timeframe: z.string().exactOptional(),
        'timeframe.any_of': z.string().exactOptional(),
        'timeframe.gt': z.string().exactOptional(),
        'timeframe.gte': z.string().exactOptional(),
        'timeframe.lt': z.string().exactOptional(),
        'timeframe.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('period_end.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/financials/v1/cash-flow-statements',
    sValidator(
      'query',
      z.object({
        cik: z.string().exactOptional(),
        'cik.any_of': z.string().exactOptional(),
        'cik.gt': z.string().exactOptional(),
        'cik.gte': z.string().exactOptional(),
        'cik.lt': z.string().exactOptional(),
        'cik.lte': z.string().exactOptional(),
        period_end: z.string().exactOptional(),
        'period_end.gt': z.string().exactOptional(),
        'period_end.gte': z.string().exactOptional(),
        'period_end.lt': z.string().exactOptional(),
        'period_end.lte': z.string().exactOptional(),
        filing_date: z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        tickers: z.string().exactOptional(),
        'tickers.all_of': z.string().exactOptional(),
        'tickers.any_of': z.string().exactOptional(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fiscal_quarter: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_quarter.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_quarter.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_quarter.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_quarter.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        timeframe: z.string().exactOptional(),
        'timeframe.any_of': z.string().exactOptional(),
        'timeframe.gt': z.string().exactOptional(),
        'timeframe.gte': z.string().exactOptional(),
        'timeframe.lt': z.string().exactOptional(),
        'timeframe.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('period_end.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/financials/v1/income-statements',
    sValidator(
      'query',
      z.object({
        cik: z.string().exactOptional(),
        'cik.any_of': z.string().exactOptional(),
        'cik.gt': z.string().exactOptional(),
        'cik.gte': z.string().exactOptional(),
        'cik.lt': z.string().exactOptional(),
        'cik.lte': z.string().exactOptional(),
        tickers: z.string().exactOptional(),
        'tickers.all_of': z.string().exactOptional(),
        'tickers.any_of': z.string().exactOptional(),
        period_end: z.string().exactOptional(),
        'period_end.gt': z.string().exactOptional(),
        'period_end.gte': z.string().exactOptional(),
        'period_end.lt': z.string().exactOptional(),
        'period_end.lte': z.string().exactOptional(),
        filing_date: z.string().exactOptional(),
        'filing_date.gt': z.string().exactOptional(),
        'filing_date.gte': z.string().exactOptional(),
        'filing_date.lt': z.string().exactOptional(),
        'filing_date.lte': z.string().exactOptional(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fiscal_quarter: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_quarter.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_quarter.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_quarter.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_quarter.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        timeframe: z.string().exactOptional(),
        'timeframe.any_of': z.string().exactOptional(),
        'timeframe.gt': z.string().exactOptional(),
        'timeframe.gte': z.string().exactOptional(),
        'timeframe.lt': z.string().exactOptional(),
        'timeframe.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('period_end.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/financials/v1/ratios',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        cik: z.string().exactOptional(),
        'cik.any_of': z.string().exactOptional(),
        'cik.gt': z.string().exactOptional(),
        'cik.gte': z.string().exactOptional(),
        'cik.lt': z.string().exactOptional(),
        'cik.lte': z.string().exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        average_volume: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'average_volume.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'average_volume.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'average_volume.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'average_volume.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        market_cap: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'market_cap.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'market_cap.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'market_cap.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'market_cap.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        earnings_per_share: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'earnings_per_share.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'earnings_per_share.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'earnings_per_share.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'earnings_per_share.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price_to_earnings: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_earnings.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_earnings.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_earnings.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_earnings.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price_to_book: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_book.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_book.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_book.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_book.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price_to_sales: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_sales.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_sales.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_sales.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_sales.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price_to_cash_flow: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_cash_flow.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_cash_flow.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_cash_flow.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_cash_flow.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price_to_free_cash_flow: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_free_cash_flow.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_free_cash_flow.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_free_cash_flow.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price_to_free_cash_flow.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        dividend_yield: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'dividend_yield.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'dividend_yield.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'dividend_yield.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'dividend_yield.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        return_on_assets: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'return_on_assets.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'return_on_assets.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'return_on_assets.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'return_on_assets.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        return_on_equity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'return_on_equity.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'return_on_equity.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'return_on_equity.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'return_on_equity.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        debt_to_equity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'debt_to_equity.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'debt_to_equity.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'debt_to_equity.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'debt_to_equity.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'current.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'current.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'current.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'current.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quick: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quick.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quick.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quick.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quick.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        cash: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'cash.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'cash.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'cash.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'cash.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        ev_to_sales: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'ev_to_sales.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'ev_to_sales.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'ev_to_sales.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'ev_to_sales.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        ev_to_ebitda: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'ev_to_ebitda.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'ev_to_ebitda.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'ev_to_ebitda.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'ev_to_ebitda.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        enterprise_value: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'enterprise_value.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'enterprise_value.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'enterprise_value.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'enterprise_value.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        free_cash_flow: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'free_cash_flow.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'free_cash_flow.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'free_cash_flow.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'free_cash_flow.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/insiders/vX/activity',
    sValidator(
      'query',
      z.object({
        tickers: z.string().exactOptional(),
        'tickers.all_of': z.string().exactOptional(),
        'tickers.any_of': z.string().exactOptional(),
        issuer_cik: z.string().exactOptional(),
        'issuer_cik.any_of': z.string().exactOptional(),
        transaction_date: z.string().exactOptional(),
        'transaction_date.gt': z.string().exactOptional(),
        'transaction_date.gte': z.string().exactOptional(),
        'transaction_date.lt': z.string().exactOptional(),
        'transaction_date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('transaction_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/insiders/vX/holdings',
    sValidator(
      'query',
      z.object({
        tickers: z.string().exactOptional(),
        'tickers.all_of': z.string().exactOptional(),
        'tickers.any_of': z.string().exactOptional(),
        issuer_cik: z.string().exactOptional(),
        'issuer_cik.any_of': z.string().exactOptional(),
        owner_cik: z.string().exactOptional(),
        'owner_cik.any_of': z.string().exactOptional(),
        last_filing_date: z.string().exactOptional(),
        'last_filing_date.gt': z.string().exactOptional(),
        'last_filing_date.gte': z.string().exactOptional(),
        'last_filing_date.lt': z.string().exactOptional(),
        'last_filing_date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('last_filing_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/taxonomies/vX/disclosures',
    sValidator(
      'query',
      z.object({
        taxonomy: z.string().exactOptional(),
        'taxonomy.any_of': z.string().exactOptional(),
        'taxonomy.gt': z.string().exactOptional(),
        'taxonomy.gte': z.string().exactOptional(),
        'taxonomy.lt': z.string().exactOptional(),
        'taxonomy.lte': z.string().exactOptional(),
        primary_category: z.string().exactOptional(),
        'primary_category.any_of': z.string().exactOptional(),
        'primary_category.gt': z.string().exactOptional(),
        'primary_category.gte': z.string().exactOptional(),
        'primary_category.lt': z.string().exactOptional(),
        'primary_category.lte': z.string().exactOptional(),
        secondary_category: z.string().exactOptional(),
        'secondary_category.any_of': z.string().exactOptional(),
        'secondary_category.gt': z.string().exactOptional(),
        'secondary_category.gte': z.string().exactOptional(),
        'secondary_category.lt': z.string().exactOptional(),
        'secondary_category.lte': z.string().exactOptional(),
        tertiary_category: z.string().exactOptional(),
        'tertiary_category.any_of': z.string().exactOptional(),
        'tertiary_category.gt': z.string().exactOptional(),
        'tertiary_category.gte': z.string().exactOptional(),
        'tertiary_category.lt': z.string().exactOptional(),
        'tertiary_category.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(200)
          .exactOptional(),
        sort: z.string().default('taxonomy.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/taxonomies/vX/risk-factors',
    sValidator(
      'query',
      z.object({
        taxonomy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'taxonomy.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'taxonomy.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'taxonomy.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'taxonomy.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        primary_category: z.string().exactOptional(),
        'primary_category.any_of': z.string().exactOptional(),
        'primary_category.gt': z.string().exactOptional(),
        'primary_category.gte': z.string().exactOptional(),
        'primary_category.lt': z.string().exactOptional(),
        'primary_category.lte': z.string().exactOptional(),
        secondary_category: z.string().exactOptional(),
        'secondary_category.any_of': z.string().exactOptional(),
        'secondary_category.gt': z.string().exactOptional(),
        'secondary_category.gte': z.string().exactOptional(),
        'secondary_category.lt': z.string().exactOptional(),
        'secondary_category.lte': z.string().exactOptional(),
        tertiary_category: z.string().exactOptional(),
        'tertiary_category.any_of': z.string().exactOptional(),
        'tertiary_category.gt': z.string().exactOptional(),
        'tertiary_category.gte': z.string().exactOptional(),
        'tertiary_category.lt': z.string().exactOptional(),
        'tertiary_category.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(200)
          .exactOptional(),
        sort: z.string().default('taxonomy.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/v1/dividends',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        ex_dividend_date: z.string().exactOptional(),
        'ex_dividend_date.gt': z.string().exactOptional(),
        'ex_dividend_date.gte': z.string().exactOptional(),
        'ex_dividend_date.lt': z.string().exactOptional(),
        'ex_dividend_date.lte': z.string().exactOptional(),
        frequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'frequency.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'frequency.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'frequency.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'frequency.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        distribution_type: z
          .enum(['recurring', 'special', 'supplemental', 'irregular', 'unknown'])
          .exactOptional(),
        'distribution_type.any_of': z
          .enum(['recurring', 'special', 'supplemental', 'irregular', 'unknown'])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/v1/exchanges',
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
    '/stocks/v1/short-interest',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        days_to_cover: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'days_to_cover.any_of': z.string().exactOptional(),
        'days_to_cover.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'days_to_cover.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'days_to_cover.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'days_to_cover.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        settlement_date: z.string().exactOptional(),
        'settlement_date.any_of': z.string().exactOptional(),
        'settlement_date.gt': z.string().exactOptional(),
        'settlement_date.gte': z.string().exactOptional(),
        'settlement_date.lt': z.string().exactOptional(),
        'settlement_date.lte': z.string().exactOptional(),
        avg_daily_volume: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'avg_daily_volume.any_of': z.string().exactOptional(),
        'avg_daily_volume.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'avg_daily_volume.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'avg_daily_volume.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'avg_daily_volume.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(10)
          .exactOptional(),
        sort: z.string().default('ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/v1/short-volume',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        date: z.string().exactOptional(),
        'date.any_of': z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        short_volume_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'short_volume_ratio.any_of': z.string().exactOptional(),
        'short_volume_ratio.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'short_volume_ratio.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'short_volume_ratio.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'short_volume_ratio.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(10)
          .exactOptional(),
        sort: z.string().default('ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/v1/splits',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        execution_date: z.string().exactOptional(),
        'execution_date.gt': z.string().exactOptional(),
        'execution_date.gte': z.string().exactOptional(),
        'execution_date.lt': z.string().exactOptional(),
        'execution_date.lte': z.string().exactOptional(),
        adjustment_type: z
          .enum(['forward_split', 'reverse_split', 'stock_dividend'])
          .exactOptional(),
        'adjustment_type.any_of': z
          .enum(['forward_split', 'reverse_split', 'stock_dividend'])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('execution_date.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stocks/vX/float',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        free_float_percent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'free_float_percent.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'free_float_percent.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'free_float_percent.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'free_float_percent.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
