import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/correlation',
    tbValidator(
      'query',
      Type.Object({
        tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
        limit: Type.Optional(Type.String({ examples: ['1000'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indices',
    tbValidator(
      'query',
      Type.Object({
        exchanges: Type.Optional(Type.String({ examples: ['binance'] })),
        timeHorizon: Type.Optional(Type.String({ examples: ['daily'] })),
        lowCap: Type.Optional(Type.String({ examples: ['true'] })),
        startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
        endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
        limit: Type.Optional(Type.String({ examples: ['1000'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/investor-grades',
    tbValidator(
      'query',
      Type.Object({
        tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
        startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
        endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
        limit: Type.Optional(Type.String({ examples: ['1000'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/market-indicator',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
        endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
        limit: Type.Optional(Type.String({ examples: ['1000'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/price',
    tbValidator(
      'query',
      Type.Object({
        tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
        startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
        endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
        limit: Type.Optional(Type.String({ examples: ['1000'] })),
        page: Type.Optional(Type.String({ examples: ['1'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/price-prediction',
    tbValidator(
      'query',
      Type.Object({
        tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
        date: Type.Optional(Type.String({ examples: ['2023-02-01'] })),
        limit: Type.Optional(Type.String({ examples: ['1000'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quantmetrics-tier-1',
    tbValidator(
      'query',
      Type.Object({
        tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
        date: Type.Optional(Type.String({ examples: ['2023-02-01'] })),
        limit: Type.Optional(Type.String({ examples: ['1000'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quantmetrics-tier-2',
    tbValidator(
      'query',
      Type.Object({
        tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
        date: Type.Optional(Type.String({ examples: ['2023-02-01'] })),
        limit: Type.Optional(Type.String({ examples: ['1000'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/resistance-support',
    tbValidator(
      'query',
      Type.Object({
        tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
        startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
        endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
        limit: Type.Optional(Type.String({ examples: ['1000'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/scenario-analysis',
    tbValidator(
      'query',
      Type.Object({
        tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
        limit: Type.Optional(Type.String({ examples: ['1000'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sentiments',
    tbValidator(
      'query',
      Type.Object({
        tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
        startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
        endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
        limit: Type.Optional(Type.String({ examples: ['1000'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens',
    tbValidator(
      'query',
      Type.Object({
        token_ids: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
        token_names: Type.Optional(
          Type.String({ examples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'] }),
        ),
        token_symbols: Type.Optional(Type.String({ examples: ['bds, bds, btc'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trader-grades',
    tbValidator(
      'query',
      Type.Object({
        tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
        startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
        endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
        limit: Type.Optional(Type.String({ examples: ['1000'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading-indicator',
    tbValidator(
      'query',
      Type.Object({
        tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
        limit: Type.Optional(Type.String({ examples: ['1000'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
