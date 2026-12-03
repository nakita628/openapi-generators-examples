import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const etfGlobalHandler = new Hono()
  .get(
    '/etf-global/v1/analytics',
    sValidator(
      'query',
      z.object({
        composite_ticker: z.string().exactOptional(),
        'composite_ticker.any_of': z.string().exactOptional(),
        'composite_ticker.gt': z.string().exactOptional(),
        'composite_ticker.gte': z.string().exactOptional(),
        'composite_ticker.lt': z.string().exactOptional(),
        'composite_ticker.lte': z.string().exactOptional(),
        processed_date: z.string().exactOptional(),
        'processed_date.gt': z.string().exactOptional(),
        'processed_date.gte': z.string().exactOptional(),
        'processed_date.lt': z.string().exactOptional(),
        'processed_date.lte': z.string().exactOptional(),
        effective_date: z.string().exactOptional(),
        'effective_date.gt': z.string().exactOptional(),
        'effective_date.gte': z.string().exactOptional(),
        'effective_date.lt': z.string().exactOptional(),
        'effective_date.lte': z.string().exactOptional(),
        risk_total_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'risk_total_score.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'risk_total_score.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'risk_total_score.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'risk_total_score.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        reward_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'reward_score.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'reward_score.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'reward_score.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'reward_score.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_total_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_total_score.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_total_score.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_total_score.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_total_score.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_grade: z.string().exactOptional(),
        'quant_grade.any_of': z.string().exactOptional(),
        'quant_grade.gt': z.string().exactOptional(),
        'quant_grade.gte': z.string().exactOptional(),
        'quant_grade.lt': z.string().exactOptional(),
        'quant_grade.lte': z.string().exactOptional(),
        quant_composite_technical: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_technical.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_technical.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_technical.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_technical.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_composite_sentiment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_sentiment.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_sentiment.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_sentiment.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_sentiment.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_composite_behavioral: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_behavioral.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_behavioral.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_behavioral.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_behavioral.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_composite_fundamental: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_fundamental.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_fundamental.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_fundamental.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_fundamental.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_composite_global: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_global.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_global.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_global.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_global.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_composite_quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_quality.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_quality.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_quality.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_quality.lte': z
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
        sort: z.string().default('composite_ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etf-global/v1/constituents',
    sValidator(
      'query',
      z.object({
        composite_ticker: z.string().exactOptional(),
        'composite_ticker.any_of': z.string().exactOptional(),
        'composite_ticker.gt': z.string().exactOptional(),
        'composite_ticker.gte': z.string().exactOptional(),
        'composite_ticker.lt': z.string().exactOptional(),
        'composite_ticker.lte': z.string().exactOptional(),
        constituent_ticker: z.string().exactOptional(),
        'constituent_ticker.any_of': z.string().exactOptional(),
        'constituent_ticker.gt': z.string().exactOptional(),
        'constituent_ticker.gte': z.string().exactOptional(),
        'constituent_ticker.lt': z.string().exactOptional(),
        'constituent_ticker.lte': z.string().exactOptional(),
        effective_date: z.string().exactOptional(),
        'effective_date.gt': z.string().exactOptional(),
        'effective_date.gte': z.string().exactOptional(),
        'effective_date.lt': z.string().exactOptional(),
        'effective_date.lte': z.string().exactOptional(),
        processed_date: z.string().exactOptional(),
        'processed_date.gt': z.string().exactOptional(),
        'processed_date.gte': z.string().exactOptional(),
        'processed_date.lt': z.string().exactOptional(),
        'processed_date.lte': z.string().exactOptional(),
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
        figi: z.string().exactOptional(),
        'figi.any_of': z.string().exactOptional(),
        'figi.gt': z.string().exactOptional(),
        'figi.gte': z.string().exactOptional(),
        'figi.lt': z.string().exactOptional(),
        'figi.lte': z.string().exactOptional(),
        sedol: z.string().exactOptional(),
        'sedol.any_of': z.string().exactOptional(),
        'sedol.gt': z.string().exactOptional(),
        'sedol.gte': z.string().exactOptional(),
        'sedol.lt': z.string().exactOptional(),
        'sedol.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('composite_ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etf-global/v1/fund-flows',
    sValidator(
      'query',
      z.object({
        processed_date: z.string().exactOptional(),
        'processed_date.gt': z.string().exactOptional(),
        'processed_date.gte': z.string().exactOptional(),
        'processed_date.lt': z.string().exactOptional(),
        'processed_date.lte': z.string().exactOptional(),
        effective_date: z.string().exactOptional(),
        'effective_date.gt': z.string().exactOptional(),
        'effective_date.gte': z.string().exactOptional(),
        'effective_date.lt': z.string().exactOptional(),
        'effective_date.lte': z.string().exactOptional(),
        composite_ticker: z.string().exactOptional(),
        'composite_ticker.any_of': z.string().exactOptional(),
        'composite_ticker.gt': z.string().exactOptional(),
        'composite_ticker.gte': z.string().exactOptional(),
        'composite_ticker.lt': z.string().exactOptional(),
        'composite_ticker.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('composite_ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etf-global/v1/profiles',
    sValidator(
      'query',
      z.object({
        processed_date: z.string().exactOptional(),
        'processed_date.gt': z.string().exactOptional(),
        'processed_date.gte': z.string().exactOptional(),
        'processed_date.lt': z.string().exactOptional(),
        'processed_date.lte': z.string().exactOptional(),
        effective_date: z.string().exactOptional(),
        'effective_date.gt': z.string().exactOptional(),
        'effective_date.gte': z.string().exactOptional(),
        'effective_date.lt': z.string().exactOptional(),
        'effective_date.lte': z.string().exactOptional(),
        composite_ticker: z.string().exactOptional(),
        'composite_ticker.any_of': z.string().exactOptional(),
        'composite_ticker.gt': z.string().exactOptional(),
        'composite_ticker.gte': z.string().exactOptional(),
        'composite_ticker.lt': z.string().exactOptional(),
        'composite_ticker.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('composite_ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etf-global/v1/taxonomies',
    sValidator(
      'query',
      z.object({
        processed_date: z.string().exactOptional(),
        'processed_date.gt': z.string().exactOptional(),
        'processed_date.gte': z.string().exactOptional(),
        'processed_date.lt': z.string().exactOptional(),
        'processed_date.lte': z.string().exactOptional(),
        effective_date: z.string().exactOptional(),
        'effective_date.gt': z.string().exactOptional(),
        'effective_date.gte': z.string().exactOptional(),
        'effective_date.lt': z.string().exactOptional(),
        'effective_date.lte': z.string().exactOptional(),
        composite_ticker: z.string().exactOptional(),
        'composite_ticker.any_of': z.string().exactOptional(),
        'composite_ticker.gt': z.string().exactOptional(),
        'composite_ticker.gte': z.string().exactOptional(),
        'composite_ticker.lt': z.string().exactOptional(),
        'composite_ticker.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('composite_ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
