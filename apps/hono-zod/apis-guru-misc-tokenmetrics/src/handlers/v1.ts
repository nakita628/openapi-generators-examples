import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/correlation',
    sValidator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indices',
    sValidator(
      'query',
      z.object({
        exchanges: z
          .string()
          .meta({ examples: ['binance'] })
          .exactOptional(),
        timeHorizon: z
          .string()
          .meta({ examples: ['daily'] })
          .exactOptional(),
        lowCap: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/investor-grades',
    sValidator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/market-indicator',
    sValidator(
      'query',
      z.object({
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/price',
    sValidator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
        page: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/price-prediction',
    sValidator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        date: z
          .string()
          .meta({ examples: ['2023-02-01'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quantmetrics-tier-1',
    sValidator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        date: z
          .string()
          .meta({ examples: ['2023-02-01'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quantmetrics-tier-2',
    sValidator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        date: z
          .string()
          .meta({ examples: ['2023-02-01'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/resistance-support',
    sValidator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/scenario-analysis',
    sValidator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sentiments',
    sValidator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens',
    sValidator(
      'query',
      z.object({
        token_ids: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        token_names: z
          .string()
          .meta({ examples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'] })
          .exactOptional(),
        token_symbols: z
          .string()
          .meta({ examples: ['bds, bds, btc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trader-grades',
    sValidator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading-indicator',
    sValidator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
