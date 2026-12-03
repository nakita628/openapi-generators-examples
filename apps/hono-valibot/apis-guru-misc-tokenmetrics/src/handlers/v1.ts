import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get(
    '/v1/correlation',
    sValidator(
      'query',
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indices',
    sValidator(
      'query',
      v.partial(
        v.object({
          exchanges: v.pipe(v.string(), v.metadata({ examples: ['binance'] })),
          timeHorizon: v.pipe(v.string(), v.metadata({ examples: ['daily'] })),
          lowCap: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/investor-grades',
    sValidator(
      'query',
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/market-indicator',
    sValidator(
      'query',
      v.partial(
        v.object({
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/price',
    sValidator(
      'query',
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
          page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/price-prediction',
    sValidator(
      'query',
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          date: v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quantmetrics-tier-1',
    sValidator(
      'query',
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          date: v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quantmetrics-tier-2',
    sValidator(
      'query',
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          date: v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/resistance-support',
    sValidator(
      'query',
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/scenario-analysis',
    sValidator(
      'query',
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sentiments',
    sValidator(
      'query',
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens',
    sValidator(
      'query',
      v.partial(
        v.object({
          token_ids: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          token_names: v.pipe(
            v.string(),
            v.metadata({ examples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'] }),
          ),
          token_symbols: v.pipe(v.string(), v.metadata({ examples: ['bds, bds, btc'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trader-grades',
    sValidator(
      'query',
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading-indicator',
    sValidator(
      'query',
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
